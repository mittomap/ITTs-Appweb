/* Sửa từng câu lỗi trong nội dung OLMS (người duyệt là giáo viên VSTEP bắt được). OLMS chỉ đọc nên sửa ở đây, mỗi lần kéo tự áp lại.
   THAY: [khóa/buổi, chữ cũ, chữ mới]: thay mọi chỗ có đúng chữ cũ trong buổi. OLMS đã sửa chữ đó thì luật tự hết tác dụng (nhật ký báo để dọn).
   DE:   [khóa/buổi, phần, chữ có trong trang, lời dẫn của trang]
   THEM: [khóa/buổi, chữ trong câu hỏi, các đáp án cũng nhận] */
const b1 = 'vstep-b1ft/', b2 = 'vstep-b2ft/', N = (a) => (Array.isArray(a) ? a : [a]);
const THAY = [
  [b2 + 15, 'Đoạn B Phần 6, 16 từ', 'Đoạn B Phần 6, 17 từ'],
  /* từ được hỏi có hai chỗ trong đoạn → nói rõ chỗ nào */
  [b1 + 23, 'in “when they talk to real people” (paragraph 3)', 'in “because they were too long” (paragraph 3)'],
  [b1 + 25, 'The word “them” in paragraph 3 refers to', 'The word “them” in “who runs one of them” (paragraph 3) refers to'],
  [b1 + 27, 'The word “they” in paragraph 5 refers to', 'The word “they” in “they never give up” (paragraph 5) refers to'],
  /* số câu của đề giấy → số câu trên app */
  [b1 + 20, 'Câu 21: bạn chọn', 'Bài Sơn Thủy Eco Park, câu 1: bạn chọn'], [b1 + 20, 'Câu 22 hỏi “easy”', 'Bài Sơn Thủy Eco Park, câu 2 hỏi “easy”'], [b1 + 20, 'Bạn lỡ câu 24 vì đang viết câu 23.', 'Bạn lỡ câu 4 vì đang viết câu 3.'], [b1 + 20, 'Câu 26: bạn chọn', 'Bài A lecture about sleep, câu 1: bạn chọn'],
  [b1 + 16, '- Đừng chỉ ghi đáp án đúng. Hãy ghi vì sao mình sai.', '- Số Question tính liền cả đề Buổi 15: Nghe Phần 1 là 1–8, Ngân và Phong là 9–12, Phỏng vấn Tú là 13–16, Đọc bài 1 là 17–26, Đọc bài 2 là 27–36.\n- Đừng chỉ ghi đáp án đúng. Hãy ghi vì sao mình sai.'],
  [b1 + 15, /^Ngân và Phong$/, 'Ngân và Phong (Questions 9–12)'], [b1 + 15, /^Phỏng vấn Tú$/, 'Phỏng vấn Tú (Questions 13–16)'],
  [b1 + 17, /^Câu 4$/, 'Câu 1'], [b1 + 17, /^Câu 5$/, 'Câu 2'], [b1 + 17, /^Câu 6$/, 'Câu 3'], [b1 + 17, /^Câu 7$/, 'Câu 4'],
  /* app không giữ bản ghi âm của buổi trước */
  [b1 + 16, 'Nghe lại file ghi âm Buổi 15. Chọn 2 câu chưa tốt nhất để làm lại.', 'Nhớ lại 2 câu bạn trả lời chưa tốt ở Buổi 15 rồi làm lại ở đây.'], [b1 + 9, 'Nghe lại bài ghi âm của bạn ở Phần 6 và soi 3 lỗi này.', 'Nhớ lại các câu bạn vừa nói ở Phần 6 và soi 3 lỗi này.'],
  [b1 + 15, 'file ghi âm Nói kèm điểm tự chấm', 'điểm tự chấm phần Nói'], [b1 + 15, 'Nghe lại bản ghi âm, viết ra 3 câu cần sửa', 'Ghi âm lại, nghe ngay rồi viết ra 3 câu cần sửa'],
  [b2 + 18, 'Làm xong mới nghe lại bản ghi âm, dò các ô tự chấm rồi mới xem bài mẫu. Giữ file ghi âm để chữa ở Buổi 19.', 'Nói xong câu nào thì nghe lại ngay, dò các ô tự chấm rồi mới xem bài mẫu. Ghi lỗi hay gặp ra để chữa ở Buổi 19.'], [b2 + 18, 'Nghe lại bản ghi âm, chấm 5 tiêu chí', 'Dựa vào các ô vừa tự chấm ở Phần 6, chấm 5 tiêu chí'],
  [b2 + 19, 'bài Viết và bản ghi âm Mock 1', 'bài Viết và lỗi Nói đã ghi lại của Mock 1'], [b2 + 19, 'nghe lại bản ghi âm phần Nói', 'xem lại lỗi Nói đã ghi'], [b2 + 19, 'bài Viết Mock 1, file ghi âm.', 'bài Viết Mock 1.'], [b1 + 27, 'file ghi âm Nói', 'điểm tự chấm phần Nói'],
  [b2 + 21, 'Nghe lại bản ghi âm và đếm cụm rào đón ở hoạt động 6.', 'Nói xong hoạt động 2 thì nghe lại ngay, đếm cụm rào đón rồi ghi vào hoạt động 6.'], [b2 + 21, 'Nghe lại bản ghi âm hoạt động 2, ghi mỗi cụm', 'Nhớ lại bài nói ở hoạt động 2, ghi mỗi cụm'],
  /* không có giáo viên chấm */
  [b2 + 18, 'Giáo viên chấm lại Viết, Nói và chữa 1-1 ở Buổi 19.', 'Viết, Nói bạn tự chấm theo bảng tiêu chí; Buổi 19 hướng dẫn tự chữa, còn thắc mắc thì hỏi Mentor.'], [b2 + 18, 'Bản ghi âm dùng để chấm lại và chữa 1-1 ở Buổi 19.', 'Nói xong nghe lại ngay để tự chấm, ghi lỗi ra để chữa ở Buổi 19.'],
  [b2 + 13, 'Nộp ảnh thư kèm 6 ô tiêu chí và quyết định của “nhà tuyển dụng”: mời thư của bạn hay thư mẫu, vì sao.', 'Viết xong, tự dò 6 ô tiêu chí rồi đóng vai “nhà tuyển dụng”: mời thư của bạn hay thư mẫu, vì sao.'],
  [b2 + 8, 'Nhiệm vụ chính của buổi. Nộp ảnh sơ đồ và file ghi âm 1 phút.', 'Nhiệm vụ chính của buổi: vẽ sơ đồ ghi chú và ghi âm nói lại 1 phút.'], [b2 + 8, 'Nộp ảnh sơ đồ ghi chú và file ghi âm nói lại 1 phút trước Buổi 9.', 'Vẽ sơ đồ ghi chú rồi ghi âm nói lại 1 phút trước Buổi 9.'],
  ...[25, 26, 27].flatMap((n) => [[b1 + n, 'Ngưỡng của trung tâm để đăng ký thi B1', 'Mốc nên đạt trước khi đăng ký thi B1'], [b1 + n, 'Bước 3: ghép lại thành bài hoàn chỉnh rồi so với bài mẫu.', 'Viết xong các bước thì ghép lại thành bài hoàn chỉnh rồi so với bài mẫu ở Phần 10.']]),
  /* ghi chú nội bộ, chữ cụt, tên phần */
  [b1 + 14, ' (câu Academic soạn thêm)', ''], [b1 + 23, ' (thang do Academic soạn thêm)', ''], ...[17, 22].map((n) => [b1 + n, 'Mở bài trước giây', 'Mở bài 15 giây']),
  [b1 + 10, '\nDạng so sánh hơn của.', ''], [b1 + 11, '\nSo sánh nhất của.', ''], [b1 + 18, '\nChia động từ.', ''],
  [b2 + 14, 'từ của Phần A', 'từ của Phần 2–4'], [b2 + 18, '| Bài 2 |', '| Phần 2 |'], [b2 + 18, '| Bài 3 |', '| Phần 3 |'], 
  [b2 + 17, 'lỡ 1 câu ở Phần 3', 'lỡ 1 câu ở Nghe Phần 3'], ...[1, 2, 3].map((n) => [b2 + 19, `(Phần ${n})`, `(Nói Phần ${n})`]), [b2 + 19, 'dù có 4 phút cho chủ đề', 'dù có 3 phút để nói'],
  [b2 + 17, 'nghe lại Phần 3 của Buổi 8, 12, 17', 'nghe lại các bài Nghe Phần 3 (bài nói dài) của Buổi 8, 12, 14, 17'],
  [b1 + 13, 'nghe kiểm tra rồi đọc theo.', 'rồi sang hoạt động sau để nghe kiểm tra và đọc theo.'], [b1 + 13, 'Nghe phần 1, thử đoán lời khuyên, rồi mới nghe phần 2.', 'Nghe Đoạn 1, thử đoán lời khuyên, rồi mới nghe Đoạn 2.'], [b1 + 13, 'rồi nghe phần 2 để kiểm tra', 'rồi nghe Đoạn 2 để kiểm tra'],
  /* số liệu, lời giải, đáp án */
  [b2 + 19, 'chi tiết sai 2/20 (90%)', 'chi tiết sai 6/20 (70%)'], [b2 + 19, 'ôn suy luận (Buổi 13, 15)', 'ôn suy luận (Buổi 6, 15)'],
  [b2 + 17, '25–35 câu (≥ 7.0) vững B2 · 19–24 câu (5.5–6.5) đạt ngưỡng', '24–35 câu (≥ 7.0) vững B2 · 19–23 câu (5.5–6.5) đạt ngưỡng'],
  [b2 + 19, 'can’t check it from home', 'can’t use her work account from home'], [b2 + 19, /Không đi làm[^→\n]*→ chắc chắn[^\n]*$/, 'Không đi làm, ở nhà không dùng được tài khoản công ty → chắc chắn đã không gửi.'],
  [b1 + 20, 'pick‿them‿up', 'pick them‿up'], [b1 + 20, 'give‿them back', 'give them back'], [b1 + 20, 'try‿them‿on', 'try them‿on'], [b1 + 20, 'take‿them‿off', 'take them‿off'],
  [b1 + 24, /^Không rung cổ họng\.$/, '/ð/ rung cổ họng: they, brother, neither, together, those. /θ/ không rung: both, thirty, think, three, birthday.'],
  [b1 + 25, 'Bốn đoạn, không viết tắt, kết bài không thêm ý mới.', 'Bốn đoạn, hoặc năm đoạn nếu có đoạn nhượng bộ; không viết tắt, kết bài không thêm ý mới.'],
  [b1 + 27, 'Parks are small and crowded, and the roads are too busy for cycling.', 'Parks are small and crowded, and the roads are too busy for cycling. As a result, many young people simply stay at home.'],
  [b2 + 21, /^(ô nhiễm|giới trẻ|nhựa|xe điện|tập thể dục|trách nhiệm|bệnh viện|[a-zà-ỹ])(?=[^\n]*Câu nào phù hợp nhất cho bài Nói B2)/, (m) => m.charAt(0).toUpperCase() + m.slice(1)]
];
const DE = [
  [b1 + 18, 10, 'Chép nguyên đề, quá ngắn', 'Đề: Some people think that children should not have smartphones until they are 15. Do you agree or disagree?\nMỗi mở bài dưới đây mắc lỗi gì?'],
  [b1 + 17, 2, 'very, very afraid (đoạn A)', 'Tìm trong bài đọc từ hoặc cụm từ có nghĩa sau.'],
  [b1 + 17, 4, 'She / be / afraid of dogs', 'Viết câu ở hiện tại hoàn thành với for hoặc since.'], [b1 + 17, 9, 'Mở bài (Today I’d …)', 'Điền cụm từ nối vào bài nói mẫu. Câu 1: 6 từ, có like to talk.'],
  [b1 + 9, 8, 'Hâm mộ', 'Điền từ còn thiếu theo gợi ý. Câu 1: 4 chữ cái, bắt đầu bằng i.'], [b1 + 9, 8, 'I like swimming more than running. (prefer)', 'Viết lại câu với từ trong ngoặc.'], [b1 + 9, 4, 'I didn’t do nothing last weekend.', 'Câu in ở đề bị sai. Chọn câu sửa đúng.'],
  [b1 + 10, 9, 'How much does an adult ticket cost?', 'Với mỗi câu hỏi, bạn sẽ quét tìm gì trong bài?'], [b1 + 10, 4, 'Trains are more faster than buses.', 'Câu in ở đề bị sai. Chọn câu sửa đúng.'], [b1 + 10, 4, 'My sister is taller than me.', 'Chọn câu có cùng nghĩa với câu đã cho.'],
  [b1 + 11, 3, 'film / boring / see', 'Viết câu: so sánh nhất + hiện tại hoàn thành với ever.'], [b1 + 11, 8, 'Phương hướng', 'Điền từ còn thiếu theo gợi ý.'], [b1 + 11, 9, 'Huế / peaceful', 'Chọn câu so sánh đúng cho mỗi lựa chọn.'],
  [b1 + 12, 8, 'Bữa sáng', 'Điền từ còn thiếu theo gợi ý.'], [b1 + 12, 10, 'Lời chào (không biết tên)', 'Điền cụm từ của thư trang trọng. Câu 1: 4 từ.'], [b1 + 12, 4, 'They’re very small for me.', 'Chọn câu có cùng nghĩa với câu đã cho.'],
  [b1 + 13, 8, 'Shall we take the bus?', 'Đọc mẩu hội thoại. Quyết định cuối cùng là gì?'],
  [b1 + 14, 9, 'Bối cảnh (I + order', 'Điền cụm từ của thư phàn nàn. Câu 1: 6 từ.'], [b1 + 14, 10, 'Xin lỗi (I’m really …)', 'Điền cụm từ của thư xin lỗi. Câu 1: 4 từ.'],
  [b1 + 18, 3, 'has played in more than 30 countries', 'Mỗi câu nói về ai? Nhìn thì của động từ: Hòa (hoạ sĩ) đã mất, Thu Hà (nghệ sĩ piano) còn sống.'], [b1 + 18, 9, 'Traffic jams are becoming a serious problem', 'Câu nào diễn đạt lại đề tốt nhất?'], [b1 + 18, 11, 'Mở kết bài (In …)', 'Điền từ còn thiếu theo gợi ý.'], [b1 + 18, 8, 'Discuss the advantages and disadvantages', 'Đề này thuộc dạng nào?'],
  [b1 + 20, 3, 'Chuông reo', 'Điền cụm động từ theo nghĩa cho sẵn, chia đúng dạng.'], [b1 + 20, 3, 'Cố gắng tìm thứ gì đó', 'Viết cụm động từ theo nghĩa và chữ cái đầu. Câu 1: l… f…'], [b1 + 20, 4, 'Write down the new words.', 'Viết lại, thay danh từ bằng it hoặc them (3 từ).'], [b1 + 20, 8, 'The tour takes about five hours', 'Ghi chú nào gọn mà đủ ý nhất?'],
  [b1 + 21, 2, 'the United States', 'Viết từ chỉ người dân của mỗi nước.'], [b1 + 21, 4, 'discover', 'Chia động từ ở bị động, quá khứ đơn.'], [b1 + 21, 4, 'Farmers grow rice', 'Viết lại câu ở bị động.'], [b1 + 21, 4, 'this school / build', 'Viết câu hỏi bị động từ gợi ý. Câu không ghi số từ: 4 từ.'],
  [b1 + 23, 2, 'Maybe she won’t come to the party.', 'Viết lại với might hoặc might not. Câu không ghi số từ: 3 từ.'], [b1 + 23, 5, 'Từ gốc: advise', 'Điền danh từ tạo từ động từ gốc.'], [b1 + 23, 8, 'the price of rice', 'Câu hỏi này thuộc dạng nào?'],
  [b1 + 24, 3, 'Giống hệt', 'Điền từ còn thiếu theo nghĩa cho sẵn.'], [b1 + 24, 4, 'I haven’t seen that film.', 'Đáp lại “tôi cũng vậy” hoặc “tôi cũng không”. Câu không ghi số từ: 3 từ.'],
  [b2 + 21, 4, 'nhiễm không khí', 'Mỗi câu là một chủ đề. Chọn câu phù hợp nhất cho bài Nói B2.']
];
const THEM = [[b1 + 18, 'Nêu lý do', ['as', 'since']], [b1 + 10, 'ngày/tháng, ví dụ 25/5', ['13/03']], [b1 + 10, 'phân số, ví dụ 1/2', ['¾']], [b1 + 20, '& Thursdays', ['Tuesday']], [b1 + 20, 'Try the tips for', ['one month', '1 month', 'month']], [b1 + 20, 'put phone on the', ['the other side']]];
const MOI = require('./sua-cau-moi.js'); THAY.push(...MOI.THAY); DE.push(...MOI.DE); THEM.push(...MOI.THEM);
const PRE = require('./sua-cau-pre.js'); THAY.push(...PRE.THAY); DE.push(...PRE.DE); THEM.push(...PRE.THEM); MOI.CAU.push(...PRE.CAU); MOI.BOT.push(...PRE.BOT);
/* thiếu câu của người A nên cả hai lựa chọn đều đúng: lấy câu A trong lời giải lên đề */
const CAU_A = /\(A: ([^)]+)\)\s*$/;

/* Bài viết, bài nói nhiều bước: đề giấy đánh số câu liền cả bài ("câu 5–12"), app chia thành hoạt động, mỗi câu tự viết là một hoạt động */
const CACH = /Cách làm|^\s*-? ?Làm (?:câu \d|lần lượt|3 bước)|ráp lại thành|[Bb]ấm giờ [^.\n]*cho câu|Bật ghi âm|bản ghi âm (?:và đếm|câu)|Ở câu \d+ bạn|chuẩn bị, \d phút nói|\(câu \d+–\d+\)\. |^\s*- Câu \d+(?:–\d+)?: |^\s*- Câu \d+–\d+ là/;
const doiSo = (p) => {
  if (p.pages.length < 2 || !p.pages.some((g) => g.kind === 'write' || g.kind === 'speak') || p.pages.some((g) => /PART \d|\(Câu \d/.test(JSON.stringify(g.qs || '')))) return null;
  const vt = []; p.pages.forEach((g, i) => { for (let k = g.qs ? g.qs.length : g.kind === 'cards' || g.kind === 'theory' ? 0 : 1; k > 0; k--) vt.push(i + 1); });
  const dau = p.pages.findIndex((g) => g.kind === 'write' || g.kind === 'speak') + 1;
  return (x) => (!CACH.test(x) ? x : x.replace(/(?<![\p{L}\d] ?\d )([Cc])âu (\d+)(?:–(\d+))?(?![\d/])/gu, (m, c, a, b) => { const A = vt[a - 1], B = vt[(b || a) - 1]; if (A > 1 && A === B && A < dau) { const t = vt.indexOf(A); return `${c}âu ${a - t}${b ? '–' + (b - t) : ''}`; } return !A || !B || A < dau ? m : `${c === 'C' ? 'Hoạt' : 'hoạt'} động ${A}${B > A ? '–' + B : ''}`; }));
};

module.exports = (R, walk, log) => {
  const B = {}; Object.keys(R).forEach((c) => R[c].forEach((s) => { if (s.src === 'olms') B[c + '/' + s.no] = s; }));
  const het = (...a) => log('câu sửa riêng không còn khớp (OLMS đã đổi), dọn trong sua-cau.js', a.join(' · ').slice(0, 110));
  Object.values(B).forEach((s) => s.parts.forEach((p) => { if (p.key === 'homework' || p._hong) return; const f = doiSo(p); if (!f) return; const L = (x) => x.split('\n').map(f).join('\n'); p.tips = p.tips.map(L); p.pages.forEach((g) => { if (g.text) g.text = g.text.map(L); ['p', 'instr', 'prompt'].forEach((k) => { if (typeof g[k] === 'string') g[k] = L(g[k]); }); }); }));
  THAY.forEach(([k, a, b, so]) => { if (!B[k]) return; let n = 0; B[k].parts.forEach((p, i) => (!so || so === i + 1) && walk(p, (x) => { const y = typeof a === 'string' ? x.split(a).join(b) : x.replace(a, b); if (y !== x) n++; return y; })); if (!n) het(k, a); });
  const trang = (k, f) => (B[k] ? B[k].parts.flatMap((p, i) => p.pages.filter((g) => f(g, i + 1))) : []);
  DE.forEach(([k, n, x, de, q1]) => { if (!B[k]) return; const G = trang(k, (g, i) => i === n && g.qs && g.qs.some((q, j) => [j ? '' : g.p, q.p, q.s, ...(q.opts || [])].join('\n').includes(x)) || (i === n && g.kind === 'match' && JSON.stringify(g).includes(x))); if (!G.length) het(k, n, x); G.forEach((g) => { g.p = de; if (q1 != null) g.qs[0].p = q1; }); });
  const cau = (k, x, f) => { let n = 0; trang(k, () => 1).forEach((g) => N(g.qs || g).forEach((q) => { if (![q.p, q.s, q.a].join('\n').includes(x)) return; f(q); n++; })); if (!n) het(k, x); };
  THEM.forEach(([k, x, acc, o]) => { if (B[k]) cau(k, x, (q) => { if (q.kind === 'open') q.acc = [...new Set((q.acc || []).concat(acc))]; else if (q.kind === 'fill') { const b = q.blanks[o || 0]; if (b) b[1] = [...new Set((b[1] || []).concat(acc))]; } }); });
  MOI.CAU.forEach(([k, x, de]) => { if (B[k]) cau(k, x, (q) => { q.p = de; }); });
  MOI.BOT.forEach(([k, x, o, bo]) => { if (B[k]) cau(k, x, (q) => { if (q.blanks && q.blanks[o]) q.blanks[o][1] = q.blanks[o][1].filter((y) => !bo.includes(y)); }); });
  MOI.TIEUCHI.forEach(([k, x, cu, moi]) => { if (!B[k]) return; let n = 0; trang(k, (g) => g.checks && String(g.q || g.prompt || '').includes(x)).forEach((g) => { g.checks = g.checks.map((c) => (c === cu ? (n++, moi) : c)); }); if (!n) het(k, cu); });
  /* đề ghi "Nói 45 giây" thì đồng hồ cũng 45 giây; bỏ dòng nhắc chỗ tô màu vì bảng trong app không tô */
  Object.values(B).forEach((s) => s.parts.forEach((p) => p.pages.forEach((g) => { const m = g.kind === 'speak' && /(?:Nói|trong) (\d+) giây/.exec(g.q || ''); if (m && +m[1] >= 10) g.lim = +m[1]; if (Array.isArray(g.text)) g.text = g.text.filter((x) => !/^- Tìm chỗ tô màu: đỏ là chỗ sai/.test(x)); })));
  /* bài mẫu ngắn hơn số từ tối thiểu thì học viên viết đúng như mẫu vẫn bị báo thiếu */
  Object.values(B).forEach((s) => s.parts.forEach((p) => p.pages.forEach((g) => { const n = g.kind === 'write' && g.sample ? g.sample.trim().split(/\s+/).length : 0; if (n && g.min > n) g.min = n; })));
  /* OLMS tách bài nhiều câu thành từng trang: chỉ trang đầu còn lệnh, trang nghe viết gọn không ghi phải viết gì, trang hỏi về bài nghe trước không có file nghe */
  const VI = /[ạảãàáâậầấẩẫăắằặẳẵóòọõỏôộổỗồốơờớợởỡéèẻẹẽêếềệểễúùụủũưựữửừứíìịỉĩýỳỷỵỹđ]/i, chuDe = (g, q) => [g.p, g.instr, q.p].filter(Boolean).join(' ').replace(/^Câu \d+$|\(\d từ\)/gm, '');
  if (B[PRE.O6.k]) B[PRE.O6.k].parts[PRE.O6.phan - 1].pages.forEach((g) => { if (g.kind === 'open' && /^____$/.test(g.p || '') && PRE.O6.o[g.a]) g.p = `Nghe và viết gọn thông tin này. ${PRE.O6.o[g.a]}: ____`; });
  PRE.LENH.forEach(([k, n, loai, lenh]) => { if (!B[k]) return; let co = 0; const p = B[k].parts[n - 1]; if (p) p.pages.forEach((g) => { const q = g.qs ? (g.qs.length === 1 && g.qs[0]) : g; if (!q || q.kind !== loai || VI.test(chuDe(g, q).replace(/(?<![\p{L}])\p{Lu}[\p{L}]*/gu, ''))) return; co++; q.p = lenh + (q.p && !/^Câu \d+$/.test(q.p) ? '\n' + q.p : ''); }); if (!co) het(k, n, lenh); });
  PRE.NGHE.forEach(([k, n, x]) => { if (!B[k]) return; const P = B[k].parts[n - 1].pages, i = P.findIndex((g) => JSON.stringify(g).includes(x)), t = P[i - 1]; if (i < 1 || P[i].audio || !t || !t.audio) return het(k, n, x); P[i].audio = t.audio; if (t.script) P[i].script = t.script; });
  /* câu 2 trở đi lặp lại nguyên câu lệnh đã có ở đầu trang */
  Object.values(B).forEach((s) => s.parts.forEach((p) => p.pages.forEach((g) => { const Q = g.qs || []; if (Q.length < 3 || !g.p) return; const S = Q.slice(1).map((q) => q.p || ''); let i = 0; while (S.every((x) => x[i] && x[i] === S[0][i])) i++; const d = S[0].slice(0, i), het2 = S.every((x) => x === S[0]) && Q[0].p === ''; const m = het2 ? d : (/^[\s\S]*(?:[.:)]\s|\n)/.exec(d) || [''])[0]; if (m.length < 14 || !VI.test(m) || (Q[0].p || '').startsWith(m)) return; Q.slice(1).forEach((q) => { q.p = q.p.slice(m.length); }); })));
  /* tiêu chí "Nhắc lại đủ N từ" đếm theo dòng gợi ý, dòng có 2 từ thì lệch: đếm theo bài mẫu. Bài mẫu ghép bằng dấu phẩy sau câu đã có dấu */
  Object.values(B).forEach((s) => s.parts.forEach((p) => p.pages.forEach((g) => { if (g.kind !== 'speak' || !g.sample) return; g.sample = g.sample.replace(/([.,?!]),(?= )/g, '$1'); const n = g.sample.split(/, | – | · |\n/).filter((x) => x.trim()).length; g.checks = (g.checks || []).map((c) => c.replace(/^(Nhắc lại đủ )\d+( từ,)/, `$1${n}$2`)); })));
  /* nối câu với biển báo: mỗi lựa chọn là cả nội dung biển, dài và lặp ở mọi câu → biển báo hiện thành khối ở trên, lựa chọn chỉ còn tên biển */
  Object.values(B).forEach((s) => s.parts.forEach((p) => p.pages.forEach((g) => { const Q = g.qs || []; if (g.text || Q.length < 3 || !Q.every((q) => q.kind === 'dd' && q.blanks.length === 1)) return; const L = Q.map((q) => [q.blanks[0][0], ...q.blanks[0][1]].sort()); if (!L[0].every((x) => /^[A-L]\. /.test(x)) || L[0].join('').length / L[0].length < 35 || L.some((x) => x.join() !== L[0].join())) return;
    const ngan = (x) => x.replace(/^([A-L]\. .{3,}?)(?:[:!.]| – ).*$/s, '$1').trim(); if (new Set(L[0].map(ngan)).size !== L[0].length) return; g.text = L[0].map((x) => (g.audio ? x : x.replace(/^([A-L])\. /, '**$1.** '))); g.title = g.title || (g.audio ? 'Các ý để chọn' : 'Các biển báo'); Q.forEach((q) => { q.blanks = [[ngan(q.blanks[0][0]), q.blanks[0][1].map(ngan)]]; }); })));
  /* OLMS (tối 22/12) chuyển từ gợi ý của câu điền, câu xếp từ sang dòng đầu lời giải: thiếu nó thì không làm được (hoặc ra hai đáp án), đưa lại lên đề */
  Object.keys(B).filter((k) => k.startsWith('vstep-a2ft/')).forEach((k) => B[k].parts.forEach((p) => p.pages.forEach((g) => (g.qs || [g]).forEach((q) => { if (q.kind !== 'fill' && q.kind !== 'order') return;
    const [d, ...r] = String(q.ex || '').split('\n'); if (!r.length || !r[0].trim() || d.length > 90 || !(/ \/ |^[✓✗○♥]/.test(d) || /đồ đựng/.test(q.p || ''))) return;
    q.ex = r.join('\n'); if (!/theo YES\/NO|[✓✗]$/.test(d)) q.p = (q.p ? q.p.replace(/\s*$/, '\n') : '') + 'Gợi ý: ' + d.trim().replace(/\.$/, ''); }))));
  /* từ gợi ý nằm ở dòng đầu lời giải đã đưa lên đề (CAU, DE) thì bỏ khỏi lời giải */
  Object.values(B).forEach((s) => s.parts.forEach((p) => p.pages.forEach((g) => (g.qs || []).forEach((q) => { const [d, ...r] = String(q.ex || '').split('\n'); if (r.length && d.length > 8 && / \/ .*\(/.test(d) && (q.p || '').startsWith(d.replace(/\.$/, '').slice(0, 12))) q.ex = r.join('\n'); }))));
  Object.values(B).forEach((s) => s.parts.forEach((p) => p.pages.forEach((g) => (g.qs || []).forEach((q) => { const m = q.opts && /^Chọn câu đúng\.?$/.test(q.p || '') && (q.ex || '').match(CAU_A); if (m) { q.p = `A: ${m[1]} B: ___`; q.ex = q.ex.replace(CAU_A, '').trim(); } }))));
  /* câu hỏi "(đoạn A)" mà bài đọc ở trang trước nữa → hiện bài đọc cạnh câu hỏi */
  Object.values(B).forEach((s) => s.parts.forEach((p) => p.pages.forEach((g, i) => { if (!g.qs || g.text || g.audio || g.qs.filter((q) => /\(đoạn [A-H]\)/.test(q.p || '')).length < 3) return; const T = p.pages.slice(0, i).reverse().find((x) => x.text && /^\[A\]/.test(x.text[0])); if (T) { g.title = T.title; g.text = T.text.slice(); g.kind = 'passage'; } })));
  /* thẻ từ có ảnh sai nghĩa */
  const ANH = /clothes_take_up\.png$|\/frost\.jpg$/; Object.values(B).forEach((s) => s.parts.forEach((p) => p.pages.forEach((g) => (g.kind === 'cards' && g.items || []).forEach((x) => { if (Array.isArray(x) && ANH.test(x[3] || '') && /^(?:take up|freeze)$/.test(x[0])) x.length = 3; }))));
  /* bước "tả ảnh" mà ảnh nằm ở trang phân tích phía trước: đưa lại ảnh vào từng bước tả */
  Object.values(B).forEach((s) => s.parts.forEach((p) => { let anh = ''; p.pages.forEach((g) => { if (g.img) anh = g.kind === 'passage' ? g.img : ''; else if (anh && g.kind === 'speak' && /^🧱 Bước (?:[①②③④]|\d · (?:Cả nhóm|Chọn 2 người))/u.test(g.q || '')) g.img = anh; else if (g.kind === 'passage') anh = ''; }); }));
};
