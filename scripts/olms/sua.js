/* Làm sạch bài lấy từ OLMS cho người tự học trên app (gọi từ ghi.js, chạy sau khi xếp buổi):
   - bỏ chữ nội bộ, số bài của tài liệu giấy, lệnh "nộp giáo viên"; gợi ý lộ đáp án chuyển xuống giải thích
   - gắn bài đọc nằm sau câu hỏi vào đúng trang câu hỏi ("đọc bài ở trên")
   - câu trả lời tự do chuyển sang bài viết tự chấm; câu đọc to không có chữ để đọc chuyển sang bài nói
   - BO: trang thiếu tranh hoặc thiếu file nghe ở OLMS, chưa làm được nên chưa đưa lên; bên nhập bổ sung thì xóa dòng tương ứng
   Trang tính từ 0, theo số trang TRƯỚC khi bỏ. */
const BO = {
  'aptis-a2ft/1/listening': [0], 'aptis-a2ft/1/vocab2': [0], 'aptis-a2ft/2/vocab2': [9, 12], 'aptis-a2ft/3/vocab': [18], 'aptis-a2ft/3/practice': [0], 'aptis-a2ft/7/exam2': [0], 'aptis-a2ft/9/vocab2': [0],
  'vstep-b1ft/13/listening': [0, 1], 'vstep-b1ft/13/practice': [0], 'vstep-b1ft/13/exam2': [0, 1], 'vstep-b1ft/14/listening': [0]
};
/* bước 5: đích: nguồn, trang tính từ 0 sau bước 1–4 */
const GAN = {
  'vstep-a2ft/9/exam2': { 1: 0, 2: 0 }, 'vstep-a2ft/15/practice2': { 1: 0 }, 'vstep-a2ft/16/writing': { 1: 0 }, 'vstep-a2ft/17/practice2': { 1: 0 }, 'vstep-a2ft/24/practice5': { 1: 0 },
  'vstep-b1ft/3/reading': { 0: 1 }, 'vstep-b1ft/6/exam3': { 1: 'exam2/1' }, 'vstep-b1ft/16/writing': { 1: 0 }, 'vstep-b1ft/19/writing2': { 1: 0, 2: 0, 4: 0 }, 'vstep-b1ft/24/writing2': { 1: 0, 4: 0 },
  'aptis-a2ft/2/vocab': { 14: 13 }, 'aptis-a2ft/3/vocab2': { 14: 13 }, 'aptis-a2ft/4/vocab': { 4: 3, 5: 3, 12: 11, 13: 11 }, 'aptis-a2ft/4/vocab2': { 7: 6, 15: 0 }, 'aptis-a2ft/5/pron': { 1: 0, 3: 0, 4: 0 }, 'aptis-a2ft/5/vocab': { 5: 4, 7: 6 },
  'aptis-a2ft/6/vocab': { 10: 9, 11: 9 }, 'aptis-a2ft/6/vocab2': { 6: 5 }, 'aptis-a2ft/6/homework': { 8: 7 }, 'aptis-a2ft/7/vocab2': { 1: 0, 4: 3, 7: 3 }, 'aptis-a2ft/8/vocab': { 1: 0, 5: 4, 9: 8 }, 'aptis-a2ft/8/pron': { 1: 0, 4: 0 },
  'aptis-a2ft/9/vocab': { 10: 9, 11: 9 }, 'aptis-a2ft/10/pron': { 1: 5, 2: 5 }, 'aptis-a2ft/13/grammar': { 4: 3 }, 'aptis-a2ft/16/practice': { 1: 0 }, 'aptis-a2ft/19/practice': { 1: 0 }
};
/* bước 6: đề nhắc tranh mà OLMS chưa có tranh */
const TR = { 'aptis-a2ft/1/vocab': /^Nhìn tranh và nghe\. Điền vào bóng nói/, 'aptis-a2ft/4/practice': /nhìn tranh 1/, 'aptis-a2ft/14/vocab': /^Nhìn tranh, viết câu với there/ };
/* Luật theo số trang ở BO, GAN, TR chỉ đúng với bài gốc lúc viết luật: học thuật nhập lại bài với mã mới thì bỏ qua luật (sua-ma.json: khóa/buổi/phần → mã bài gốc) */
const MA = require('./sua-ma.json'), cuBai = (p, key) => MA[key] === p._id;
const VI = /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữự]/gi;
const viet = (t) => { const w = String(t).split(/\s+/).length, n = (String(t).match(VI) || []).length; return n / Math.max(1, w) > 0.45; };
/* Dọn ở bước cuối, cho mọi chữ kể cả lựa chọn trả lời và mẹo */
const CUOI = [
  [/🖍️? Tô 3 màu trước, trả lời sau:/gu, 'Đọc một lượt, để ý từ chỉ thái độ trước rồi mới trả lời:'], [/ Bài luyện này được nghe 2 lần\./g, ' Bạn thử nghe tối đa 2 lần như lúc luyện thi.'],
  [/lần 2 làm các câu ở trang sau\. Chấm xong mới mở transcript\./g, 'lần 2 kiểm lại rồi mới chấm.'],
  [/Bấm nghe ◀ Đoạn ghi âm ở trên/g, 'Bấm nghe đoạn ghi âm ở trên'],
  /* App không có đồng hồ ở các trang này và không có "Bước N" của OLMS: ghi thành thời gian cần đạt */
  [/(?:[🎬🕘✍️⏱◷]\uFE0F?\s*)?Bấm giờ:?\s*((?:Core|Part \d|Writing)[^.\n]*? = \d+ phút[^.\n]*)\./gu, (m, x) => 'Thời gian: ' + x.replace(/ = /g, ' ') + '.'],
  [/(?:[🎬🕘✍️⏱◷]\uFE0F?\s*)?(?:Tự b|B)ấm giờ (?=\d+ phút)/gu, 'Làm trong '], [/(?<=[,.] )bấm giờ (?=\d+ phút)/g, 'trong '], [/không nhìn lại Bước \d+/g, 'không xem lại bài trước'],
  /* 22/12/2026, B1 buổi 9–27, B2 buổi 13–24: người học tự học, không có giáo viên chấm, không có giấy, không có giao diện OLMS */
  [/ Viết và Nói còn được giáo viên chấm lại\./g, ''], [/\*\*Nộp cho giáo viên:\*\*/g, '**Lưu lại để so với lần sau:**'], [/- Nộp cho giáo viên:/g, '- Lưu lại để xem trước ngày thi:'], [/- Nộp ba mở bài này cho giáo viên\./g, '- Để một lát rồi đọc lại, tự sửa ba mở bài này.'], [/, rồi nộp cho giáo viên chấm\./g, ', rồi tự chấm theo tiêu chí.'], [/- Tự chấm trước, rồi nộp cho giáo viên chấm lại\./g, '- Tự chấm, rồi chấm lại sau 1 ngày.'], [/ rồi nộp bản viết lại cho giáo viên\./g, ' rồi so với bài mẫu.'],
  [/hỏi giáo viên lộ trình riêng/g, 'hỏi Mentor lộ trình riêng'], [/ghi câu hỏi để hỏi giáo viên ở Buổi 19/g, 'ghi câu hỏi để hỏi Mentor'], [/; giáo viên chấm lại ở Buổi 19\./g, '; Buổi 19 sẽ hướng dẫn chữa lại.'], [/để nộp trước Buổi 19/g, 'để chữa ở Buổi 19'], [/để tự chấm và nộp cho giáo viên/g, 'để tự chấm'], [/- Mang (kế hoạch, bài Viết Mock 1, file ghi âm) và 2 câu hỏi cho giáo viên đến buổi chữa 1-1\./g, '- Giữ $1. Còn thắc mắc thì hỏi Mentor.'], [/bạn muốn giáo viên trả lời ở buổi chữa 1-1/g, 'bạn muốn hỏi Mentor'],
  [/rồi gạch chân từ vựng và cấu trúc đã dùng/g, 'rồi đọc lại, đếm từ vựng và cấu trúc đã dùng'], [/rồi gạch chân từ nối, khoanh tròn từ quy chiếu, ghi số từ/g, 'rồi đọc lại, kiểm từ nối, từ quy chiếu và số từ'], [/tự gạch chân từ nối, khoanh tròn từ quy chiếu và ghi số từ/g, 'đọc lại, kiểm từ nối, từ quy chiếu và số từ'], [/tự gạch chân từ vựng và cấu trúc đã dùng/g, 'đọc lại, đếm từ vựng và cấu trúc đã dùng'], [/khoanh mỗi từ nối/g, 'tìm từng từ nối'], [/bạn khoanh bừa/g, 'bạn chọn bừa'],
  [/bài 3 Buổi 18 để xem cụm tô đỏ chỉ chỗ chứa đáp án/g, 'Phần 3 Buổi 18, đọc giải thích để tìm chỗ chứa đáp án'], [/bấm “sửa bài” ở Phần 7 để xem cụm tô đỏ chứa đáp án/g, 'đọc giải thích từng câu ở Phần 7 để tìm chỗ chứa đáp án'], [/Đọc lời đoạn nghe sau khi nộp\./g, 'Làm xong mới đọc lời thoại.'], [/(I get a lot of emails every day\.) → R/g, '$1 → receive (nhận)'], [/Làm theo thứ tự bài 2 → 13/g, 'Làm theo thứ tự Phần 2 → 13'],
  [/nộp mỗi bài/g, 'kết thúc mỗi bài'], [/Đếm từ trước khi nộp/g, 'Đếm từ trước khi chấm'], [/thì khoanh (tạm|một đáp án)/g, 'thì chọn $1'], [/^khoanh tạm/g, 'chọn tạm'],
];
const CUT = [
  /* chữ sót của bản giấy, câu hai đáp án, câu thiếu lời dẫn (giáo viên VSTEP soát 22/12/2026) */
  [/Khoanh a, b hoặc c\./g, 'Chọn đáp án đúng.'], [/khoanh (?=mức|\d dạng)/g, 'chọn '], [/chọn câu đúng ở từng câu bên phải/g, 'chọn câu đúng ở từng câu'], [/Thanks for your email\. → O/g, 'Thanks for your email. → Mở bài'], [/(closest in meaning to…) → 2/g, '$1 → Từ vựng'],
  [/(Bài nói về [^.]+\.) Lựa chọn\.$/g, '$1 Mỗi lựa chọn dưới đây sai kiểu nào?'], [/^add to basket · check out first$/g, 'Bấm cho vào giỏ trước, rồi mới thanh toán.'], [/Bảng tự chấm \(nhiệm vụ chính, bước 2\):\*\* để 1 ngày rồi nghe/g, 'Bảng tự chấm:** nghe'], [/- Tổng ___\/10\. Đạt 8–10(?=: )/g, '- Cộng điểm 5 dòng. 8–10'], [/0–4: nộp kèm câu hỏi cho giáo viên/g, '0–4: xem lại các phần chiến thuật rồi ghi âm lại'],
  [/^The word “they” in paragraph 3 refers to$/g, 'The word “they” in “when they talk to real people” (paragraph 3) refers to'], [/^You go through this before you leave the country\.$/g, 'An officer checks your passport here before you leave the country.'],
  /* lớp học có nộp bài; app tự học không có chỗ nộp */
  [/\s*(?:🎙\s*)?Nộp trước Buổi \d+:[\s\S]*$/g, ''], [/: nộp bài(?=\.| ·)/g, ': đạt yêu cầu'], [/ rồi mới nộp\./g, ' rồi tự chấm lại.'], [/Nộp ảnh bài, ghi số từ và thời gian\./g, 'Ghi lại số từ và thời gian.'], [/trước khi nộp bài viết/g, 'trước khi viết bài'], [/What ___ you do in the evening\?/g, 'What ___ you do in the evening on your last holiday?'], [/\s*🎒 Hộp từ\.\s*$/g, ''], [/trước khi nộp bài tự học/g, 'trước khi làm các phần cuối buổi'],
  [/\s*(?:Buổi này|Khoá B2 Buổi 1) không có file nghe\./g, ''], [/Khoanh (?=A, B)/g, 'Chọn '], [/Làm xong mới lật (\d+) thẻ flashcard bên dưới/g, 'Làm xong mới lật $1 thẻ từ ở trang sau'], [/lần 2 làm câu 7–9/g, 'lần 2 làm các câu ở trang sau'],
  [/Câu \d+–\d+ luyện từng câu/g, 'Các bước đầu luyện từng câu'], [/Câu \d+ là thi thử/g, 'Trang cuối là thi thử'], [/(mỗi mở bài) \d ô/g, '$1 theo các tiêu chí'],
  [/Bấm nghe lại ◀ (Talk \d) ở trên một lần nữa/g, 'Nghe lại $1 một lần nữa'], [/\s*Đoạn 1: để ý “I’ll give them that[\s\S]*$/g, ''], [/Đọc lướt cả bài, tô màu trong đầu, rồi viết 1 câu (\([^)]*\)) dự đoán thái độ của tác giả/g, 'Nhớ lại những từ vừa tô màu, rồi viết 1 câu $1 tóm lại thái độ của tác giả'],
  [/Bấm nghe ◀ Đoạn ghi âm ở trên\.?/g, 'Bấm nghe đoạn ghi âm.'],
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
  const each = (f) => Object.keys(R).forEach((c) => R[c].forEach((s) => { if (s.src === 'olms') s.parts.forEach((p) => {
    /* một bài nhập kiểu lạ không được làm hỏng cả lượt: bài đó bị giữ lại, cap-nhat.js báo */
    if (p._hong) return; try { f(p, c + '/' + s.no + '/' + p.key, s, c); } catch (e) { p._hong = 1; log('không chỉnh được bài', c + '/' + s.no + '/' + p.key + ': ' + e.message); }
  }); }));
  /* 0. VSTEP B1, B2: buổi đánh số bài 1, 2, 3... liền nhau thì bài N trên OLMS = Phần N trong app, nên đổi "bài 8" thành "Phần 8" (dấu \u2060 giữ số khỏi luật "phần trước" ở CUT, bỏ ở cuối).
     Số 1–4 chỉ đổi khi rõ là phần của buổi ("cụm từ ở bài 4", "học ở bài 3"). Không đụng "Phần 1–4" của đề thi, "bài đọc 3–4", "thân bài 2" */
  const walk = (o, f) => { if (Array.isArray(o)) o.forEach((x, i) => { if (typeof x === 'string') o[i] = f(x); else walk(x, f); }); else if (o && typeof o === 'object') Object.keys(o).forEach((k) => { if (k[0] === '_' || k === 'audio' || k === 'img' || k === 'key') return; if (typeof o[k] === 'string') o[k] = f(o[k]); else walk(o[k], f); }); };
  Object.keys(R).filter((c) => /^(?:vstep-(?:a2|b[12])ft|aptis-b1ft)$/.test(c)).forEach((c) => R[c].forEach((s) => {
    if (!s.parts.every((p, i) => p.key === 'homework' || p._n === i + 1)) return;
    const n = s.parts.length, SO = /(?<![\p{L}\d]|mở )(?:[Bb]ài|[Pp]hần) (\d{1,2})(?:[a-h](?![\p{L}\d]))?(?:(–| và (?:bài |phần )?)(\d{1,2}))?(?!\d|[.:]\d|[%/]| từ(?! vựng)| phút| câu| ô(?!n))/gu;
    const f = (x) => (/^Mốc bài/.test(x) ? x.replace(/(Mốc|làm lại) bài (\d+)(?:(–| và )(\d+))?/g, (m, a, b, c2, d) => `${a} Phần \u2060${b}${d ? (c2 === '–' ? '–\u2060' : ' và Phần \u2060') + d : ''}`) : x).replace(SO, (m, a, b, d, i, t) => ((Math.max(+a, +d || 0) < 5 && !(/^b/.test(m) && /(?:cụm[^.\n]{0,20} (?:ở|của)|từ (?:ở|của)|học ở|chia 2 lần:|collocation ở|^Mốc|^Tóm tắt) $/.test(t.slice(Math.max(0, i - 40), i)))) || Math.max(+a, +d || 0) > n ? m : 'Phần \u2060' + a + (d ? (b[0] === '–' ? '–\u2060' : ' và Phần \u2060') + d : '')));
    s.parts.forEach((p) => { p.tips = p.tips.map(f); p.pages.forEach((g) => { walk(g.text || [], f); ['p', 'instr', 'prompt', 'q', 'ex', 'title'].forEach((k) => { if (typeof g[k] === 'string') g[k] = f(g[k]); }); if (g.checks) g.checks = g.checks.map(f); (g.qs || []).forEach((q) => ['p', 'ex'].forEach((k) => { if (typeof q[k] === 'string') q[k] = f(q[k]); })); }); });
  }));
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
  /* 1b. viết theo từng bước "Bước 3/12": đề bài nằm ở trang trước → nhắc lại đề ngay trong từng bước */
  each((p) => {
    let de = '';
    p.pages.forEach((g) => {
      if (g.kind === 'passage' && g.text) { const m = /Đề/.test([g.title, ...g.text].join(' ')) && g.text.join('\n').match(/\*\*([A-Z][^*]{60,400})\*\*/); if (m) de = m[1].trim(); }
      else if (g.kind === 'write' && de && /Bước \d+\/\d+/.test(g.prompt || '') && !g.prompt.includes(de)) g.prompt = 'Đề: ' + de + '\n' + g.prompt;
    });
  });
  /* 1b2. tiêu chí "Nêu đúng Idea 1": Idea nằm trong bảng ở trang trước → ghi luôn ý đó vào tiêu chí */
  each((p) => { let T = ''; p.pages.forEach((g) => { if (g.kind === 'passage' && g.text) T = g.text.join('\n'); else if (g.kind === 'write' && g.checks) g.checks = g.checks.map((x) => { const m = x.match(/^(Nêu đúng Idea (\d))$/), d = m && T.match(new RegExp('\\| Idea ' + m[2] + ' \\| ([^|]+) \\|')); return d ? `Nêu đúng ý: ${d[1].trim()}` : x; }); }); });
  each((p) => p.pages.forEach((g) => { if (g.qs && /^Nghe và trả lời\.?$/.test(g.p || '') && g.qs.every((q) => q.kind === 'fill' || q.kind === 'dd')) g.p = 'Nghe và điền từ còn thiếu.'; }));
  /* đề chung dính vào câu 1 ("Điền phiếu. Ví dụ: Tour length: two days. · Bus leaves at:", "Viết quốc tịch. Ví dụ: ..."): đưa lên lời dẫn của trang */
  const LENH = /^(?:★|✓|♥|Ví dụ|Viết|Điền|Chia|Dùng|Chọn|Hoàn thành|Mỗi|Xếp|Nghe|Ghi chú|Từ cho sẵn|Phiếu|Không xem|Nối|Tìm danh từ|Có quy tắc|Thẻ|Nhóm)/;
  each((p) => p.pages.forEach((g) => {
    if (!g.qs || g.qs.length < 2 || !/^(?:|Nghe và trả lời\.?)$/.test(g.p || '')) return;
    const q = g.qs[0], t = String(q.p || '');
    if (q.kind === 'fill' || q.kind === 'dd') { if (q.s && LENH.test(t) && t.length > 12 && !g.qs.slice(1).some((x) => LENH.test(x.p || ''))) { g.p = t.replace(/\s*(?:Câu|Số) \d+\s*[:.]?$/, ''); q.p = ''; } return; }
    if (q.kind !== 'open' || !/Ví dụ|Điền|Viết|Nghe|Ghi (?:chú|1)|Từ cho sẵn/.test(t) || g.qs.slice(1).some((x) => /Ví dụ:/.test(x.p || ''))) return;
    const m = t.match(/^([\s\S]{12,}) · ([^·]{2,})$/) || t.match(/^([\s\S]{12,}[.!?”)])\s+([^.\n]{2,}(?:____?[^\n]{0,40}|[:→?]))\s*$/);
    if (m && (m[1].match(/\(/g) || []).length === (m[1].match(/\)/g) || []).length) { g.p = m[1].trim(); q.p = m[2].trim(); }
  }));
  /* 1b3. câu có hai đáp án đúng: đổi lựa chọn gây nhiễu */
  const DOI = [[/không đọc\? Từ: hour$/, 'h', 'r', 'u'], [/give me a ___ to the station/, 'ride', 'walk'], [/heard about the accident ___ the news/, 'in', 'to']];
  each((p) => p.pages.forEach((g) => [g, ...(g.qs || [])].forEach((q) => DOI.forEach(([re, x, y, z]) => { if (q.opts && re.test(q.p || '') && q.opts[q.a] !== x) q.opts = q.opts.map((o) => (z ? (o === y ? z : o) : o === x ? y : o)); }))));
  each((p) => p.pages.forEach((g, i) => {
    /* bài chọn tiêu đề có câu mở đầu: app đánh số cả câu mở đầu nên lệch với "paragraph [1]" → đưa câu mở đầu lên lời dẫn */
    if (g.text && g.text.length > 2 && !/^____/.test(g.text[0]) && g.text.slice(1).every((x) => /^____/.test(x)) && (g.qs || []).some((q) => /paragraph \[1\]/.test(q.p))) g.p = [g.p || 'Đọc bài rồi trả lời các câu hỏi.', `Câu mở đầu của bài: “${g.text.shift()}”`].filter(Boolean).join(' ');
    /* hỏi thang điểm trước khi bảng điểm hiện ra */
    const j = (g.qs || []).findIndex((q) => /^Điểm tổng 3\.5 vẫn đạt B1/.test(q.p)), sau = p.pages[i + 1]; if (j >= 0 && g.qs.length > 1 && sau && sau.qs && sau.qs.length && sau.kind === 'passage') sau.qs.push(...g.qs.splice(j, 1));
  }));
  /* bài thi nhiều trang mà bài chữa sau đó gọi "câu 12", "Nghe 21": app đánh số lại ở mỗi trang nên ghi thêm số câu của cả bài */
  each((p, key, s) => {
    if (!/^(Mini Test|Exam practice)/.test(p.name) || p.pages.filter((g) => g.qs && g.qs.length).length < 2) return;
    if (!s.parts.slice(s.parts.indexOf(p) + 1).some((x) => x.key !== 'homework' && /\((?:câu|Câu) \d+\)|(?:Nghe|Đọc) \d+, \d+|🪤 Câu \d+/.test(JSON.stringify(x.pages)))) return;
    let n = 0; p.pages.forEach((g) => (g.qs || (/^(theory|cards|speak|write)$/.test(g.kind) ? [] : [g])).forEach((q) => { n++; if (q.p && !/^\(Câu/.test(q.p)) q.p = `(Câu ${n}) ${q.p}`; }));
  });
  /* 1c. gợi ý "Câu 3: ..." nằm trên trang câu hỏi làm lộ đáp án → bỏ khỏi trang; câu chưa có lời giải thì thành lời giải của đúng câu đó */
  each((p) => p.pages.forEach((g) => {
    if (g.kind !== 'passage' || !g.qs || g.qs.length < 3) return;
    const move = (line) => {
      const S = line.replace(/^- /, '').split(/(?<=[.!?”)])\s+(?=(?:Câu|Chỗ trống) \d)/), keep = [];
      S.forEach((x) => {
        const m = x.match(/^(?:Câu|Chỗ trống) (\d+(?:(?:, | và |–)\d+)*)(?::| (?=\p{L}))/u); if (!m) { const k = x.search(/(?<=[.!?”)])\s+(?:Câu|Chỗ trống) \d/); keep.push(k < 0 ? x : x.slice(0, k)); return; }
        const N = m[1].split(/, | và /).flatMap((r) => { const [a, b] = r.split('–').map(Number); return b ? Array.from({ length: b - a + 1 }, (_, i) => a + i) : [a]; });
        if (N.some((n) => !g.qs[n - 1])) { keep.push(x); return; }
        const t = m[0].endsWith(':') && N.length === 1 ? x.slice(m[0].length).trim() : x; N.forEach((n) => { const q = g.qs[n - 1]; if (!q.ex) q.ex = 'Gợi ý: ' + t; });
      });
      const k = keep.join(' ').trim(); return k && line.startsWith('- ') ? '- ' + k : k;
    };
    const has = (x) => /(?:^|[.!?”)] |^- )(?:Câu|Chỗ trống) \d+[^\n]{0,14}?(?::| là | cần | đã | dùng )/.test(x) && !/Xem|bảng/.test(x.slice(0, 12)) && !x.startsWith('|');
    if (g.p && has(g.p)) g.p = g.p.split('\n').map((x) => (has(x) ? move(x) : x)).filter(Boolean).join('\n');
    if (g.text) g.text = g.text.map((x) => (/\n/.test(x) || !has(x) ? x : move(x))).filter(Boolean);
  }));
  /* 1d. đề viết nhắc "đoạn [5]" của bài đọc ở trang trước → chép đoạn đó vào đề */
  each((p) => {
    let T = [];
    p.pages.forEach((g) => { if (g.kind === 'passage' && g.text) T = g.text; else if (g.kind === 'write') { const m = (g.prompt || '').match(/đoạn \[(\d+)\]/), d = m && T.find((x) => x.startsWith('[' + m[1] + ']')); if (d && !g.prompt.includes(d)) g.prompt += '\n' + d; } });
  });
  /* 2. bỏ trang thiếu tranh, thiếu file nghe */
  each((p, key) => { if (BO[key] && cuBai(p, key)) { p.pages = p.pages.filter((g, i) => !BO[key].includes(i)); log('bỏ trang thiếu tranh hoặc file nghe', key + ' trang ' + BO[key].join(', ')); } });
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
        if (g.audio && g.qs.length && g.qs.every((q) => q.kind === 'dd' && q.blanks.length === 1 && [q.blanks[0][0]].concat(q.blanks[0][1]).every((o) => /^\d+\s/.test(o) && o.length > 40))) {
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
      if (g.kind === 'ar' && viet(g.s)) return [{ kind: 'speak', instr: 'Nói to, rồi tự chấm theo tiêu chí.', q: [g.p, g.s].filter(Boolean).join('\n'), lim: 60, ...(g.audio ? { audio: g.audio } : {}), checks: (g.checks || []).length ? g.checks : ['Nói rõ, đủ âm cuối', 'Đã nghe lại bản ghi âm'], sample: '' }];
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
    const M = GAN[key]; if (!M || !cuBai(p, key)) return;
    const P = p.pages.slice(), drop = new Set();
    Object.keys(M).forEach((d) => {
      const f = M[d], src = typeof f === 'number' ? P[f] : s.parts.find((x) => x.key === f.split('/')[0]).pages[+f.split('/')[1]], g = P[d];
      if (!src || !g || (g.text || []).length) { log('không gắn được bài', key + ' trang ' + d); return; }
      const text = src.text ? src.text.slice() : [src.s.replace(/\{\{(\d+)\}\}/g, (x, n) => src.blanks[n - 1][0])], T = { ...(src.plain ? { plain: 1 } : {}), title: src.title || '', text };
      if (g.kind === 'passage') Object.assign(g, T); else { const { audio, ex, ...q } = g; Object.keys(g).forEach((k) => delete g[k]); Object.assign(g, { kind: 'passage', p: q.s ? q.p || '' : '' }, T, audio ? { audio } : {}, { qs: [{ ...q, p: q.s ? '' : q.p, ex }] }); }
      if (typeof f === 'number' && src.plain && !src.qs.length && +d === f + 1) drop.add(src);
      g.p = (g.p || '').replace(/Đọc lại đoạn văn ở phần (?:trước|7)/, 'Đọc lại đoạn văn').replace(/ \(xem mô tả hình ở bài trên\)/, '');
    });
    if (key === 'aptis-a2ft/8/pron') P[4].text = P[0].text.concat(P[2].text);
    p.pages = P.filter((g) => !drop.has(g));
  });
  /* câu 8–9 dùng chung danh sách câu trả lời a–i với trang trước */
  each((p) => p.pages.forEach((g, i) => { if (/cùng các câu trả lời a–i ở trên/.test(g.p || '') && p.pages[i - 1]) { const m = (p.pages[i - 1].p || '').match(/Câu trả lời:\s*(a [\s\S]*?\bi [^\n]*)/); if (m) g.p = 'Tiếp tục câu 8–9. Câu trả lời: ' + m[1].trim(); } }));
  /* 6. đề nhắc tranh mà OLMS chưa có tranh */
  /* Bài điền sơ đồ: dòng có chỗ trống (1) phải đứng trước bảng chứa các chỗ trống sau */
  each((p) => p.pages.forEach((g) => { if (!g.plain || !g.text) return; const b = g.text.findIndex((x) => /^\|/.test(x) && /\([2-9]\) ?_{2,}/.test(x) && !/\(1\) ?_{2,}/.test(x)), d = g.text.findIndex((x, i) => i > b && !/^\|/.test(x) && /\(1\) ?_{2,}/.test(x)); if (b >= 0 && d > b) g.text.splice(b, 0, g.text.splice(d, 1)[0]); }));
  /* Bóng nói có file nghe riêng thì nghe là điền được, không cần tranh: bỏ chữ "Nhìn tranh và" rồi giữ lại */
  each((p) => p.pages.forEach((g) => { if (/^Nhìn tranh và nghe\. Điền vào bóng nói/.test(g.p || '') && !g.img && (g.audio || (g.qs || []).some((q) => q.audio))) g.p = g.p.replace('Nhìn tranh và nghe', 'Nghe'); }));
  each((p, key) => { const n = p.pages.length; if (TR[key] && cuBai(p, key)) { p.pages = p.pages.filter((g) => !TR[key].test(g.p || '')); log('bỏ trang thiếu tranh hoặc file nghe', key + ' (theo chữ đề) ' + (n - p.pages.length)); } });
  each((p, key, s) => { s.parts = s.parts.filter((x) => x.pages.length); s.mins = s.parts.reduce((n, x) => n + x.mins, 0); });
  each((p) => p.pages.forEach((g) => { if (g.qs && !g.p && g.qs[0] && /person which teaches/.test(g.qs[0].p)) g.p = 'Mỗi câu có một lỗi. Viết lại phần sai.'; }));
  each((p) => { delete p._n; });
  Object.keys(R).forEach((c) => walk(R[c], (x) => CUOI.reduce((t, [re, y]) => t.replace(re, y), x.replace(/\u2060/g, ''))));
  require('./sua-cau.js')(R, walk, log); const SOMAU = { duoc: 0, rot: 0 };
  /* Bài nghe mà OLMS chưa gắn file nghe: chỉ có trang "Trước khi nghe" và câu hỏi thì chưa làm được, giữ lại chờ file (cap-nhat.js báo mỗi lượt). Số "Phần N" trong buổi, và "Buổi X, Phần N", dời theo.
     Bài nghe có lời thoại trong lời giải ("Lời nghe: ...") thì máy đọc tạm cho tới khi có file thật */
  /* Câu nghe viết mà OLMS chưa gắn file nghe nhưng chữ người đọc đã có sẵn: máy đọc tạm cả bài, trước mỗi câu đọc số câu; có file thật thì dùng file.
     - lời giải mở đầu bằng "Lời nghe: ...": đọc đúng phần tiếng Anh, bỏ phần dịch và giải thích phía sau
     - "Nghe lại và điền" một đoạn thoại: đọc câu thoại đã điền đủ, bỏ tên người nói */
  const phanAnh = (x) => { const t = x.split('\n')[0].replace(/ \(.*$/, ''), S = t.match(/[^.?!]+[.?!]*(?:\s|$)/g) || [t], i = S.findIndex((c, k) => k && (/^\s*\p{Ll}/u.test(c) || /(?:nhấn|nối âm|đọc|nghĩa là)/i.test(c))); return (i < 0 ? S : S.slice(0, i)).join('').trim(); };
  const doc = (g, L) => { g.audio = L.map((x, k) => `Number ${k + 1}. ${x}`).join('\n'); g.script = L.map((x, k) => `${k + 1}. ${x}`).join('\n'); if (g.p === 'Nghe và trả lời.') g.p = 'Nghe rồi viết câu trả lời. Số đọc ở đầu mỗi câu là số câu hỏi.'; };
  each((p) => p.pages.forEach((g) => { if (g.qs && g.qs.length > 1) g.p = (g.p || '').replace(/^Câu 1\. (?=\p{Lu})/u, ''); }));
  /* lời dặn tiếng Việt dính liền đề tiếng Anh: đề xuống dòng riêng */
  each((p) => p.pages.forEach((g) => ['p', 'q', 'prompt', 'instr', 'sit'].forEach((k) => { if (typeof g[k] === 'string') g[k] = g[k].replace(/^(Làm trong \d+ phút[^.\n]*\.) (?=[A-Z][a-z’]+ [a-z]+ (?:[a-z]+|[A-Z]))/, (m, a, i, t) => (/[à-ỹđ]/i.test(t.slice(a.length, a.length + 60)) ? m : a + '\n')); })));
  const boTen = (x) => x.replace(/^\d+ · [^.]*\. (?=\p{Lu}[\p{L}]*: )/u, '').replace(/(^|[.?!] )\p{Lu}[\p{L}]*: /gu, '$1').trim();
  each((p) => p.pages.forEach((g, i) => {
    const Q = g.qs || []; if (g.audio || !Q.length || Q.some((q) => q.audio)) return;
    if (Q.every((q) => /^Lời nghe: /.test(q.ex || ''))) doc(g, Q.map((q) => phanAnh(q.ex.replace('Lời nghe: ', ''))));
    else if (/^(?:🎧 )?Nghe (?:lại )?và điền/.test(g.p || '') && !p.pages.slice(0, i).some((x) => x.audio) && Q.every((q) => q.kind === 'fill' && /\p{Lu}[\p{L}]*: /u.test(q.s || ''))) doc(g, Q.map((q) => boTen(q.s.replace(/\{\{(\d+)\}\}/g, (m, n) => q.blanks[n - 1][0]))));
  }));
  const doiP = {};
  Object.keys(R).forEach((c) => R[c].forEach((s) => {
    const coTieng = (p) => p.pages.some((g) => g.audio || (g.qs || []).some((q) => q.audio)), m = {}; let n = 0;
    s.parts.forEach((p, i) => {
      if (p._hong || p.key === 'homework') return;
      if (/^Nghe /.test(p.title) && !coTieng(p) && p.pages.some((g) => /Trước khi nghe/.test(g.title || ''))) { p._cho = 1; return; }
      m[i + 1] = ++n;
      p.pages.forEach((g) => { if (g.audio || !g.qs || !g.qs.length || !g.qs.every((q) => !q.audio && /\nLời nghe: /.test(q.ex || ''))) return; const L = g.qs.map((q, k) => `${k + 1}. ${q.ex.split('\nLời nghe: ')[1]}`); g.audio = L.map((x) => x.replace(/(?:^|(?<=[.?!] ))(?:Man|Woman|Speaker|[A-Z][a-z]+): /g, '').replace(/^(\d+)\. (?:Man|Woman): /, 'Number $1. ').replace(/^(\d+)\. /, 'Number $1. ')).join('\n'); g.script = L.join('\n'); g.p = g.p || 'Nghe từng đoạn ngắn rồi chọn đáp án đúng. Đoạn 1 cho câu 1, đoạn 2 cho câu 2, cứ thế tới hết.'; });
    });
    if (Object.keys(m).length < s.parts.filter((p) => p.key !== 'homework').length) doiP[c + '/' + s.no] = m;
  }));
  const KN = /(?:Reading|Listening|Speaking|Writing|Core|Nghe|Đọc|Viết|Nói|đề|bài) $/;
  Object.keys(R).forEach((c) => R[c].forEach((s) => s.parts.forEach((p) => walk(p, (x) => {
    let b = 0; /* "Buổi 5, Phần 5 và Phần 9": cả hai số đều của Buổi 5 */
    return x.replace(/Buổi (\d+)(?=,? Phần)|\n|\||Phần (\d+)(?:–(\d+))?/g, (t, bu, a, z, i) => { if (bu) { b = +bu; return t; } if (!a) { b = 0; return t; } const m = doiP[c + '/' + (b || s.no)]; return !m || KN.test(x.slice(0, i)) || !m[a] ? t : `Phần ${m[a]}${z ? '–' + (m[z] || z) : ''}`; });
  }))));
  /* gắn dấu {-chỗ sai-} {+chỗ đúng+} theo chữ tô màu trên OLMS (chuyen.js ghi ở _mau). Tìm theo cả chữ đứng trước, đứng sau; đoạn đã bị luật nào sửa lại thì bỏ màu chỗ đó */
  Object.keys(R).forEach((c) => R[c].forEach((s) => s.parts.forEach((p) => p.pages.forEach((g) => {
    const M = g._mau; delete g._mau; if (!M || !g.text) return;
    const gon = (x) => x.replace(/\*\*/g, '').replace(/\|/g, '/').replace(/[\s\u00a0]+/g, ' ');
    M.forEach(([t, x, d, k]) => { const a = gon(t).slice(-24), z = gon(d).slice(0, 24), chu = gon(x).trim(), e = (y) => y.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s+'), noi = (y) => [...y].map((h) => (h === ' ' ? '\\s*' : e(h))).join('(?:\\*\\*|\\{[-+]|[-+]\\})*');
      const re = new RegExp('(' + noi(a.trim()) + '[\\s*{}+-]*)(' + noi(chu) + ')(?=[\\s*{}+-]*' + (z.trim() ? noi(z.trim()) : a.trim() ? '\\s*(?:\\||$|\\n|·)' : '\\s*\\|') + ')'); let xong = 0;
      g.text = g.text.map((l) => (xong ? l : l.replace(re, (m, q, w, vt) => { if (/\{[-+]/.test(w) || (!a.trim() && vt > 0 && !/[|·\n]\s*(?:\*\*)?$/.test(l.slice(0, vt))) || l.slice(Math.max(0, vt + q.length - 2), vt + q.length).match(/\{[-+]/)) return m; xong = 1; const b = (w.match(/\*\*/g) || []).length % 2; return b ? m : `${q}{${k}${w}${k}}`; }))); if (!xong) SOMAU.rot++; else SOMAU.duoc++; });
  }))));
  if (SOMAU.duoc) log('chữ tô màu đã gắn ' + SOMAU.duoc + ' chỗ, chỗ không khớp', SOMAU.rot + ' chỗ (đoạn đã sửa hoặc lặp), không ảnh hưởng bài học');
  /* Lời giải OLMS chỉ ghi chữ cái đáp án ("b", "C."): bỏ, để lời giải soạn thêm gắn vào; có lý do trong ngoặc ("b (be + tuổi)") thì giữ lý do. Chỉ có mặt chữ cái làm học viên không biết vì sao */
  moiCau(R, (q) => { const x = String(q.ex || '').trim(), m = /^[a-mY]\.?\s*\((.+)\)\.?$/i.exec(x) || /^[A-K]\s*·\s*(.+)$/.exec(x); if (/^[a-mY]\.?$/i.test(x)) q.ex = ''; else if (m) q.ex = m[1].charAt(0).toUpperCase() + m[1].slice(1); });
  require('./loi-giai.js').gan(R, log); /* lời giải, bài mẫu, mẹo soạn thêm: sau mọi luật sửa chữ, vì khóa tính theo chữ cuối cùng */
  /* Tên gọi theo app: nút trong bài ghi "lời thoại"; app không có đồng hồ đếm nên không dặn "đặt đồng hồ". Chạy sau cùng để khóa lời giải ở trên không đổi */
  Object.keys(R).forEach((c) => walk(R[c], (x) => x.replace(/(mở|đọc|từ|với|xem) transcript/gi, '$1 lời thoại').replace(/🎧 Transcript/g, '🎧 Lời thoại').replace(/(Đặt đồng hồ|Bấm giờ) (?=\d+ phút)/g, 'Làm trong ').replace(/(đặt đồng hồ|bấm giờ) (?=\d+ phút)/g, 'làm trong ').replace(/🕘 Bấm giờ: Reading = /g, '🕘 Thời gian: Reading = ')));
  /* Câu còn mơ hồ, đáp án lộ, tiếng Anh chưa tự nhiên (người chấm nội dung 23/12): [khóa/buổi, chữ cũ, chữ mới], đổi đúng chuỗi trong buổi đó */
  SUA_CHU.forEach(([k, a, b, thay]) => { const [c, n] = k.split('/'), s = (R[c] || []).find((x) => String(x.no) === n); let co = 0; if (s) walk(s.parts, (x) => { if (!x.includes(a)) return x; co++; return x.split(a).join(b); }); if (co && thay) s._thay = 1; if (!co) log('sửa chữ không còn khớp', k + ': ' + a.slice(0, 50)); });
  Object.keys(R).forEach((c) => R[c].forEach((s) => s.parts.forEach((p) => p.pages.forEach((g) => (g.qs || [g]).forEach((q) => { const d = SUA_DE.find(([k, x]) => k === c + '/' + s.no && [q.p, ...(q.opts || [])].includes(x)); if (d) Object.assign(q, d[2]); const w = NHAN_THEM.find(([k, x]) => k === c + '/' + s.no && (q.s || '').includes(x)); if (w && q.blanks) q.blanks[0][1] = [...new Set([...q.blanks[0][1], ...w[2]])]; if (c === 'vstep-b1ft' && String(s.no) === '5' && q.opts) { if (q.opts[0] === 'fly' && q.opts[1] === 'are flying') q.opts[0] = 'flown'; if (q.p === 'Chọn câu đúng.' && /hiện tại tiếp diễn|lịch tối nay/.test(q.ex || '') && !/be going to/.test(q.ex)) q.p = 'Chọn câu hợp với việc đã hẹn trước.'; } })))));
  /* "Câu 1: …", "Câu 2: …" trùng đúng số thứ tự app tự đánh thì bỏ, không để hiện "1. Câu 1: …" */
  Object.keys(R).forEach((c) => R[c].forEach((s) => s.parts.forEach((p) => p.pages.forEach((g) => {
    const Q = g.qs || [], SO = /^Câu (\d+)\s*:\s*/; if (Q.length < 2 || !Q.every((q, i) => (SO.exec(q.p || '') || [])[1] === String(i + 1))) return;
    Q.forEach((q) => { q.p = q.p.replace(SO, '').replace(/^\p{Ll}/u, (x) => x.toUpperCase()); });
  }))));
  /* Câu hỏi tách trang nhưng vẫn hỏi về đoạn vừa nghe ("Nghe lại đoạn ghi âm…", "bài vừa nghe") thì mang theo nút nghe của trang đó, học viên không phải lùi lại */
  Object.keys(R).forEach((c) => R[c].forEach((s) => s.parts.forEach((p) => p.pages.forEach((g, i, P) => {
    if (g.audio || g.kind !== 'passage' || !(g.qs || []).length) return;
    const t = g.p || '', sau = /^Nghe câu khẳng định \(Đoạn ghi âm ở bài sau/.test(t);
    if (!sau && !/Nghe lại đoạn ghi âm|bài vừa nghe/.test(t) && !NGHE_TIEP.includes([c, s.no, p.key, i].join('/'))) return;
    const n = sau ? P[i + 1] : P.slice(0, i).reverse().find((x) => x.audio); if (!n || !n.audio) return log('không thấy đoạn nghe để mang theo', [c, s.no, p.key, i].join('/'));
    g.audio = n.audio; if (n.script) g.script = n.script;
    g.p = t.replace(/ \((?:bài trước|Đoạn ghi âm ở bài sau)\)/, '').replace(/ (?:theo|đúng như) bài vừa nghe ở hoạt động (?:trước|đầu)/, ' theo đoạn nghe');
  }))));
  /* OLMS để câu hỏi của giám khảo ở một trang riêng rồi mới tới trang có ảnh ("Nghe giám khảo hỏi · Part 2 · Câu 1"): app cho nút nghe nằm ngay ở câu nói, bỏ trang đệm */
  Object.keys(R).forEach((c) => R[c].forEach((s) => s.parts.forEach((p) => { p.pages = p.pages.filter((g, i, P) => {
    const n = P[i + 1]; if (g.kind !== 'passage' || !g.audio || (g.qs || []).length || !/^\P{L}*Nghe giám khảo hỏi/u.test(g.title || '') || !n || n.kind !== 'speak' || n.audio) return true;
    n.audio = g.audio; return false;
  }); })));
  /* APTIS B2 buổi 6: OLMS cho "Nghe lại và chọn từ đúng" trước lượt nghe đầu tiên "Nghe và ghép": đổi chỗ, nghe hiểu ý trước rồi mới nghe lại từng từ */
  (R['aptis-b2ft'] || []).forEach((s) => s.parts.forEach((p) => { const [a, b] = p.pages; if (!b || b.kind !== 'match' || !/^Nghe và ghép/.test(b.p || '') || !a.audio || (a.qs || []).length !== 1 || !/^Nghe lại/.test(a.qs[0].p || '')) return;
    const { qs, ...dau } = a; p.pages.splice(0, 2, { ...dau, qs: [] }, b, { kind: 'passage', p: a.qs[0].p, audio: a.audio, ...(a.script ? { script: a.script } : {}), qs: [{ ...qs[0], p: '' }] }); }));
  /* Trong phần nghe (và mọi trang dặn "Nghe lại…", "Nghe và…"), câu hỏi nằm sau trang có đoạn ghi âm thì mang nút nghe theo: học viên không phải nhớ hay lùi lại (người duyệt 24/12).
     Trang soi lỗi, so hai lần làm, giảng ngữ pháp không cần nghe lại thì thôi */
  const KHONG_NGHE = /^\s*(?:🩺|📈|⏱|🪞|⚖️|📊|🧯|📝|📢)/u, DAN_NGHE = /(?:^|\n)Nghe (?:lại|và|audio)|bật audio/, laFile = (x) => /^https?:/.test(x || '');
  Object.keys(R).forEach((c) => R[c].forEach((s) => s.parts.forEach((p) => { let n = null; p.pages.forEach((g) => {
    if (g.audio) { if (laFile(g.audio)) { n = g; if (!g.script) { const m = p.pages.find((x) => x.audio === g.audio && x.script); if (m && ((g.qs || []).length || g.kind === 'order' || g.kind === 'match')) g.script = m.script; } } else n = null; return; }
    const hoi = g.kind === 'order' || g.kind === 'match' || (g.kind === 'passage' && (g.qs || []).length && !g.qs.some((q) => q.audio)); if (!n || !hoi || KHONG_NGHE.test(g.title || '')) return;
    if ((!/^listening/.test(p.key) || c === 'vstep-a2ft' || /Kỹ năng/.test(g.title || '')) && !DAN_NGHE.test(g.p || '')) return;
    g.audio = n.audio; const m = p.pages.find((x) => x.audio === n.audio && x.script); if (m) g.script = m.script;
    if (g.kind === 'passage' && !g.p && !g.title && g.qs.every((q) => q.kind === 'mc')) g.p = 'Nghe lại rồi chọn đáp án đúng.';
  }); })));
  /* Câu nói trùng nguyên câu hỏi và ảnh với câu đã có tiếng giám khảo ở buổi khác thì dùng chung tiếng */
  Object.keys(R).forEach((c) => { const co = {}, S = []; R[c].forEach((s) => s.parts.forEach((p) => p.pages.forEach((g) => { if (g.kind !== 'speak') return; if (g.audio) co[g.q + '|' + g.img] = g.audio; else if (g.img && (g.q || '').length > 60) S.push(g); }))); S.forEach((g) => { const a = co[g.q + '|' + g.img]; if (a) g.audio = a; }); });
  /* Gợi ý riêng của câu điền đầu tiên ("Hai chữ", "im-", "r…") bị OLMS nhập lên đề chung của cả trang: trả về câu đầu, câu sau không hiện nhầm gợi ý. Số chữ đúng cho mọi ô thì để chung */
  Object.keys(R).forEach((c) => R[c].forEach((s) => s.parts.forEach((p) => p.pages.forEach((g, i) => {
    const Q = g.qs || []; if (Q.length < 2 || !g.p || Q.some((q) => q.kind !== 'fill') || (g.p.indexOf('\n') < 0 && !Q.some((q) => q.p))) return;
    const L = g.p.split('\n'), k = L.findIndex((x) => x.length <= 40 && !/[.:?!]$/.test(x) && !/^(?:Ví dụ|Khung|Gợi ý|Câu|Đoạn|Bài|Đề|Nghe|Điền|Viết|Chọn|Hoàn|Đổi|Chia|Dùng|Sửa|Nối|Chỉ)/.test(x)); if (k < 0) return;
    const d = L[k], so = /^(\d) (?:từ|chữ)$/.exec(d); if (so && Q.every((q) => !q.p && q.blanks.every((b) => String(b[0]).split(' / ').some((x) => x.trim().split(/\s+/).length === +so[1])))) return;
    L.splice(k, 1); g.p = L.join('\n'); const q = Q[0]; q.p = q.p ? q.p + ' (' + d + ')' : '(' + d + ')'; if (process.env.XEM_GOI) console.error('GOI', c, s.no, p.key, i, JSON.stringify(d), '|', g.p, '|', q.p, '|', q.s, '|', Q[1].p, '|', String(q.blanks[0][0]));
  }))));
  /* Lựa chọn "B (Carmen)", "E (cuối)" đã có ô chữ cái A, B, C của app đứng trước: chỉ giữ phần trong ngoặc. Bài đọc đánh chữ cho người viết ("**C · Priya…") mà lựa chọn xếp số khác thì ô chữ lấy theo bài đọc (q.chu) */
  moiCau(R, (q, g) => {
    if (q.kind !== 'mc' || !q.opts) return; const T = q.opts.map((o) => /^[A-Z] \(([^()]+)\)$/.exec(o)); if (T.every(Boolean)) { q.opts = T.map((m) => m[1].charAt(0).toUpperCase() + m[1].slice(1)); return; }
    const N = q.opts.map((o) => { const l = (g.text || []).map((t) => /^\*\*([A-H]) · ([^,*]+)/.exec(t)).find((m) => m && (m[2] === o || m[2].endsWith(' ' + o))); return l && l[1]; }); if (N.every(Boolean) && N.some((x, i) => x !== 'ABCDEFGH'[i])) q.chu = N.join('');
  });
  /* App ghi ô đáp án bằng chữ hoa: lệnh "(a, b hoặc c)" viết hoa theo */
  Object.keys(R).forEach((c) => walk(R[c], (x) => x.replace(/\(a, b (hoặc|hay) c\)/g, '(A, B $1 C)').replace(/\(a hoặc b\)/g, '(A hoặc B)').replace(/Chọn a hoặc b\./g, 'Chọn A hoặc B.')));
  require('./sua-audit.js')(R); /* sửa trong đợt audit 30/12/2026: phải nằm cuối cùng */
  return R;
};
const moiCau = (R, f) => Object.keys(R).forEach((c) => R[c].forEach((s) => s.parts.forEach((p) => p.pages.forEach((g) => (g.qs || [g]).forEach((q) => f(q, g))))));
module.exports.clean = clean;
/* Các phần có luật theo số trang: bài gốc đổi thì luật có thể lệch, cap-nhat.js giữ bản trong app và báo */
module.exports.fixed = new Set([BO, GAN, TR].flatMap(Object.keys).concat(Object.entries(GAN).flatMap(([k, m]) => Object.values(m).filter((v) => typeof v === 'string').map((v) => k.replace(/[^/]+$/, v.split('/')[0])))));
const NHAN_THEM = [['vstep-b1ft/9', 'Did you meet {{1}} interesting', ['somebody', 'someone']], ['vstep-b1ft/14', '{{1}} call you because my phone battery', ['I wasn\'t able to', 'I was not able to', 'I was unable to']]];
/* đổi đề bài của đúng một câu: [khóa/buổi, đề hoặc một lựa chọn của câu đó, phần đổi] */
const SUA_DE = [
  ['vstep-b1ft/13', 'I think you shouldn’t go.', { p: 'Câu nào nghe tự nhiên hơn?' }],
  ['vstep-b1ft/10', 'What will they buy for their mother?', { instr: 'Nghe hội thoại, chọn đáp án đúng.' }]
];
/* trang không ghi lời dặn nhưng câu hỏi nằm trong đoạn nghe liền trước: khóa/buổi/phần/trang (đếm từ 0) */
const NGHE_TIEP = ['vstep-b1ft/4/practice2/2', 'vstep-b1ft/5/listening/1', 'vstep-b1ft/7/listening/1', 'aptis-b1ft/1/practice7/1', 'aptis-b1ft/2/practice7/1'];
/* Số 1 ở cuối dòng: app thay tranh OLMS chưa có bằng hình khác, bài đó không tính là giống OLMS tới khi OLMS có tranh (dòng không còn khớp) */
const SUA_CHU = [
  /* Bài giảng nằm chung màn với câu viết, câu nói sau nó (docs/10 mục 64): số "hoạt động N" của OLMS không còn khớp số câu học viên thấy, nên gọi bằng việc */
  ['vstep-b2ft/20', '- Hoạt động 2–6 là câu trích từ một bài Mock 1 (đề: cấm quảng cáo đồ ăn nhanh nhắm vào trẻ em). Hoạt động 7: áp dụng', '- 5 câu đầu trích từ một bài Mock 1 (đề: cấm quảng cáo đồ ăn nhanh nhắm vào trẻ em). Câu cuối: áp dụng'],
  ['vstep-b2ft/21', 'nói liền 3 phút (hoạt động 2), rồi trả lời 3 câu hỏi thêm, mỗi câu khoảng 40 giây (hoạt động 3–5).', 'nói liền 3 phút, rồi trả lời 3 câu hỏi thêm, mỗi câu khoảng 40 giây.'],
  ['vstep-b2ft/21', 'Nói xong hoạt động 2 thì nghe lại ngay, đếm cụm rào đón rồi ghi vào hoạt động 6. Dưới 3 cụm: đọc bài mẫu hoạt động 2, chọn 5 cụm', 'Nói xong bài 3 phút thì nghe lại ngay, đếm cụm rào đón rồi ghi vào câu cuối của phần này. Dưới 3 cụm: đọc bài mẫu của bài nói đó, chọn 5 cụm'],
  ['vstep-b2ft/21', 'Nhớ lại bài nói ở hoạt động 2, ghi', 'Nhớ lại bài nói 3 phút, ghi'],
  ['vstep-b2ft/25', 'dựa vào bằng chứng ở hoạt động 2', 'dựa vào bằng chứng bạn đã ghi'],
  ['vstep-b2ft/25', 'có bằng chứng ở hoạt động 2', 'có bằng chứng bạn đã ghi'],
  ['vstep-b2ft/29', 'ghi bằng chứng ở hoạt động 2. b.', 'ghi bằng chứng vào câu đầu của phần này. b.'],
  ['vstep-b2ft/29', 'dựa vào bằng chứng ở hoạt động 2', 'dựa vào bằng chứng bạn đã ghi'],
  ['vstep-b2ft/29', 'có bằng chứng ở hoạt động 2', 'có bằng chứng bạn đã ghi'],
  ['vstep-b2ft/30', 'Topic 1: Music (hoạt động 2–4). Topic 2: Getting around (hoạt động 5–7).', 'Topic 1: Music (3 câu đầu). Topic 2: Getting around (3 câu tiếp theo).'],
  ['vstep-b2ft/30', '2 phút nói (hoạt động 8).', '2 phút nói.'],
  ['vstep-b2ft/30', '3 phút nói (hoạt động 9), rồi trả lời 3 câu hỏi thêm (hoạt động 10–12).', '3 phút nói, rồi trả lời 3 câu hỏi thêm.'],
  ['aptis-b2ft/24', '🎙 Bản ghi âm từ Buổi 1 đến Buổi 24', '🎙 Bảng số giây nói của hai lần thi thử'],
  ['aptis-b2ft/24', 'mở bản ghi âm đầu tiên của bạn ở Buổi 1, rồi nghe bản ghi hôm nay. Nghe liền nhau. Bạn sẽ tự biết mình đã đi xa đến đâu.', 'nói lại câu đầu tiên bạn đã nói ở Buổi 1, nghe lại ngay. So với lần đầu, bạn sẽ thấy mình đã đi được bao xa.'],
  ['aptis-b2ft/24', 'Hẹn gặp bạn ở ngày thi. Good luck!', 'Chúc bạn thi tốt. Good luck!'],
  /* App không giữ bản ghi sau khi đóng trang: câu bảo mở bản ghi cũ đổi thành nói lại rồi nghe ngay (29/12/2026) */
  ['aptis-b2ft/11', 'Mở bản ghi **Speaking Part 4** ở Bài 12. Nghe lại, bấm giờ và trả lời:', 'Nói lại **Speaking Part 4** của đề thi thử vừa làm rồi nghe lại ngay (app chỉ giữ bản ghi khi trang còn mở). Bấm giờ và trả lời:'],
  ['aptis-b2ft/12', 'Mở lại bản ghi ở Buổi 11 (Bài 11, 12). Ghi số giây ra giấy.', 'Nói lại phần Speaking của đề thi thử ở Buổi 11, nghe lại ngay từng câu (app chỉ giữ bản ghi khi trang còn mở). Ghi số giây ra giấy.'],
  ['aptis-b2ft/23', 'Mở bản ghi Speaking Part 4 ở Bài 12. Nghe lại, bấm giờ và trả lời:', 'Nói lại Speaking Part 4 của đề thi thử vừa làm rồi nghe lại ngay (app chỉ giữ bản ghi khi trang còn mở). Bấm giờ và trả lời:'],
  ['aptis-b2ft/24', 'Mở lại bản ghi ở Buổi 23 (Bài 11, 12). Ghi số giây ra giấy.', 'Nói lại phần Speaking của đề thi thử ở Buổi 23, nghe lại ngay từng câu (app chỉ giữ bản ghi khi trang còn mở). Ghi số giây ra giấy.'],
  /* OLMS nhắc "tranh", "biển" mà không kèm hình: thêm hình ngay cạnh số để làm được câu */
  ['aptis-a2ft/3', 'Tranh 2 {{1}} · Tranh 3 {{2}} · Tranh 4 {{3}} · Tranh 5 {{4}} · Tranh 6 {{5}} · Tranh 7 {{6}} · Tranh 8 {{7}} · Tranh 9 {{8}} · Tranh 10 {{9}} · Tranh 11 {{10}} · Tranh 12 {{11}}', '2. 😄 {{1}} · 3. 😠 {{2}} · 4. 🥶 {{3}} · 5. 🍴 {{4}} · 6. 😟 {{5}} · 7. 😢 {{6}} · 8. 🥵 {{7}} · 9. 😱 {{8}} · 10. 🥤 {{9}} · 11. 🥱 {{10}} · 12. 😣 {{11}}', 1],
  ['aptis-a2ft/3', 'Nối từ với tranh 1–12. Ví dụ mẫu: tranh 1 → tired.', 'Chọn từ đúng với mỗi hình. Ví dụ mẫu: 1. 😴 → tired.'],
  ['aptis-a2ft/3', '2. {{1}} {{2}}\n3. {{3}} {{4}}\n4. a {{5}} {{6}}\n5. the {{7}} {{8}}\n6. {{9}} {{10}}', '2. 🍜 {{1}} {{2}}\n3. 🍵 {{3}} {{4}}\n4. 👗 (áo dài) a {{5}} {{6}}\n5. 🏘️ (phố cổ Hội An) the {{7}} {{8}}\n6. ☕ {{9}} {{10}}', 1],
  ['aptis-a2ft/3', 'để gọi tên mỗi tranh. Ví dụ mẫu: 1 → a red flag.', 'để gọi tên mỗi hình, mỗi từ dùng một lần. Ví dụ mẫu: 1. 🚩 → a red flag.'],
  ['aptis-a2ft/3', 'Biển 2 {{1}} · Biển 3 {{2}} · Biển 4 {{3}} · Biển 5 {{4}} · Biển 6 {{5}} · Biển 7 {{6}} · Biển 8 {{7}} · Biển 9 {{8}}', '2. 🚭 {{1}}\n3. 📵 {{2}}\n4. 🚫🏊 {{3}}\n5. 🚫🅿️ {{4}}\n6. ⚠️ {{5}}\n7. 🚶🟢 {{6}}\n8. 🚫🍔 {{7}}\n9. 🚫📷 {{8}}', 1],
  ['aptis-a2ft/3', 'Ví dụ mẫu: 1 → Turn right.', 'Ví dụ mẫu: 1. ➡️ → Turn right.'],
  ['aptis-b2ft/4', 'Nghe lần 3 và trả lời câu hỏi', 'Nghe lại và trả lời câu hỏi'],
  ['vstep-a2ft/11', 'Câu hỏi cần trợ động từ (QuASI).', 'Câu hỏi cần trợ động từ: từ để hỏi + do / does + chủ ngữ + động từ.'],
  ['vstep-a2ft/13', 'Câu hỏi cần did (QuASI).', 'Câu hỏi cần did: từ để hỏi + did + chủ ngữ + động từ nguyên mẫu.'],
  ['vstep-b2ft/7', 'Đọc đoạn thân bài cho đề ở Phần 8.', 'Đọc đoạn thân bài cho đề ở Phần 8: Working from home will soon replace working in an office completely. To what extent do you agree or disagree?'],
  ['vstep-b1ft/5', 'Chọn câu đúng với bạn, rồi tính điểm:', 'Đọc quiz và nhẩm câu đúng với bạn. Cách tính điểm:'],
  ['vstep-b1ft/5', 'Làm bài trắc nghiệm vui trước, cộng điểm, rồi trả lời câu hỏi bên cạnh.', 'Đọc quiz trước cho biết từ, rồi trả lời 5 câu hỏi về bài.'],
  ['vstep-b1ft/5', 'Đừng bỏ qua bước viết từng câu. Ghép 8 câu đó lại, bạn đã có gần đủ 120 từ.', 'Ở các hoạt động sau, bạn viết từng câu của bức thư. Ghép các câu đó lại là gần đủ 120 từ.'],
  ['aptis-a2ft/6', '🕘 Listening: nghe đoạn ghi âm (mỗi đoạn 2 lần), không dừng. Core: 4 phút. Làm liền, không xem lại tài liệu. Hết giờ mới xem đáp án.', 'Nghe mỗi đoạn 2 lần, không dừng giữa chừng. Làm xong hết mới xem đáp án.'],
  ['vstep-b1ft/13', 'VSTEP B1 Nghe Phần 2 (8 câu)', 'VSTEP B1 Nghe Phần 2 (2 trong 3 đoạn, 8 câu)'],
  ['vstep-b1ft/2', 'I ___ my phone at the airport.', 'I ___ my phone at the airport yesterday.'],
  ['vstep-b1ft/2', 'the Nho Quế River was shining green', 'the Nho Quế River was bright green'],
  ['vstep-b1ft/2', 'asked us to use it', 'asked to use it'],
  ['vstep-b1ft/5', 'In Nói Phần 2 you choose ___ options.', 'In VSTEP Speaking Part 2, you choose ___ options.'],
  ['vstep-a2ft/9', 'comes into the streets', 'floods the streets'],
  ['vstep-a2ft/9', 'Câu nào ghét nhất?', 'Câu nào cho thấy người nói ghét việc này nhất?'],
  ['aptis-a2ft/13', 'on the table in the living room, in its red bag', 'in the living room'],
  ['aptis-a2ft/13', 'she knew the camera was big and black with a long lens, but she didn’t see it at dinner.', 'she described a camera she didn’t see.'],
  ['aptis-a2ft/13', 'Tìm 3 chi tiết không khớp (3 chi tiết chính: nơi gặp, loại phim, cách về nhà). Mỗi', 'Tìm các chi tiết không khớp giữa hai lời kể. Mỗi'],
  ['aptis-a2ft/13', ' (chấp nhận như chi tiết phụ)', ''],
  ['vstep-b2ft/7', 'Làm trong 5 phút, không xem lại bài cũ. Nên chia 2 lần: Phần 1–5 ngữ pháp và từ vựng (khoảng 40 phút), Phần 6–10 VSTEP Viết Task 2 (khoảng 80 phút).', 'Làm trong 5 phút, không xem lại bài cũ.'],
  ['vstep-b2ft/11', 'nghe liền 4 đoạn', 'nghe liền từ đầu tới cuối'],
  ['aptis-a2ft/16', 'Chọn Y (Yuna), L (Lars) hoặc F (Fatima)', 'Chọn Yuna, Lars hoặc Fatima'],
  ['aptis-a2ft/20', 'nằm ở đầu (B), giữa (M) hay cuối (E) bài phỏng vấn', 'nằm ở đầu, giữa hay cuối bài phỏng vấn'],
  ['aptis-a2ft/9', '): Hi! I’m making a playlist', '):\nHi!\nI’m making a playlist'],
  ['aptis-a2ft/9', 'after the party! Amara', 'after the party!\nAmara'],
  ['aptis-a2ft/9', '**Phúc:** Hi Amara, Thanks for your email!', '**Phúc:**\nHi Amara,\nThanks for your email!'],
  ['aptis-a2ft/9', 'on Sunday the 21st! See you, Phúc', 'on Sunday the 21st!\nSee you,\nPhúc'],
  ['aptis-a2ft/9', 'theo công thức A-R-E (3 câu). Q: What do you like doing at the weekend? ✗ Football.', 'theo công thức A-R-E (3 câu).\nCâu hỏi: What do you like doing at the weekend?\nTrả lời quá ngắn: Football.'],
  ['aptis-a2ft/5', 'What do you do at the weekend? ✗ Football. Cinema. Viết lại', 'What do you do at the weekend?\nTrả lời quá ngắn: Football. Cinema.\nViết lại'],
  ['aptis-a2ft/7', '(tranh công viên B): ✗ Park. Woman.', '(tranh công viên B):\nPark. Woman.']
];
