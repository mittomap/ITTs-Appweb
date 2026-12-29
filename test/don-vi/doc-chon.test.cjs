/* Đọc đáp án khi bấm chọn (src/js/doc-chon.js): câu nào đọc, đọc lúc nào, đọc gì. Đáp án viết trước theo yêu cầu của anh 29/12/2026.
   Chạy: node --test test/don-vi/doc-chon.test.cjs */
const { test } = require('node:test'), assert = require('node:assert/strict'), { napApp } = require('../nap.cjs');
const w = napApp(), A = w.App; let giong = [{ lang: 'en-GB' }];
w.speechSynthesis = { getVoices: () => giong, cancel() {}, speak() {} }; A.tts.ok = true;
const P = (name, them) => ({ name, key: 'x', pages: [], ...them }), PRON = P('Pronunciation'), VOC = P('Vocabulary'), GRA = P('Grammar'), LUYEN = P('Practice');
const mc = (p, opts, a = 0, them) => ({ kind: 'mc', p, opts, a, ...them });
const doc = (p, q, x) => { const d = A.docChon.cau(p, q); if (!d) return 'im'; if (d.kieu === 'sau') return 'sau: ' + d.sau; const r = d.dap(x); return r ? r.say : 'ô im'; };

test('Bấm chọn là đọc: từ, cụm ngắn tiếng Anh', () => {
  assert.equal(doc(VOC, mc('Từ nào không cùng nhóm?', ['aunt', 'cousin', 'neighbour'], 2), 'cousin'), 'cousin');
  assert.equal(doc(GRA, mc('My parents ___ this car since 2010.', ['have had', 'have been having', 'have']), 'have had'), 'have had');
  assert.equal(doc(LUYEN, { kind: 'dd', p: '', s: 'a {{1}} of rice', blanks: [['bowl', ['cup']]] }, 'cup'), 'cup');
  assert.equal(doc(VOC, { kind: 'fill', p: '', s: 'My {{1}}', blanks: [['bag', [], ['big']]] }, 'big'), 'big');
  assert.equal(doc(PRON, mc('Từ nào có âm khác?', ['bread', 'eat', 'meat']), 'eat'), 'eat', 'từ có âm khác: vẫn phải tự nghe và so');
});
test('Ký hiệu âm: đọc từ mẫu', () => {
  const q = mc('Từ “class” có âm nào?', ['/əʊ/', '/uː/', '/ɑː/'], 2), d = A.docChon.cau(PRON, q);
  assert.deepEqual(['/əʊ/', '/uː/', '/ɑː/'].map((x) => d.dap(x).say), ['phone', 'boot', 'car']); assert.equal(d.dap('/əʊ/').nho, 'phone');
  assert.equal(doc(PRON, mc('Từ “phone” có âm nào?', ['/əʊ/', '/uː/']), '/əʊ/'), 'boat', 'không đọc đúng từ đang hỏi');
  assert.equal(doc(PRON, mc('six', ['/ɪ/ fish 🐟', 'tree /iː/']), 'tree /iː/'), 'tree');
  assert.equal(doc(PRON, mc('Âm nào?', ['/uː/ dài', '/ʊ/ ngắn']), '/ʊ/ ngắn'), 'bull');
  assert.equal(doc(PRON, mc('six', ['/ɪ/ fish', '/iː/ tree'], 0, { audio: 'assets/a.mp3' }), '/iː/ tree'), 'tree', 'có đoạn nghe một từ: ký hiệu âm vẫn đọc');
  assert.equal(doc(PRON, mc('the đọc là', ['/ði/', '/ðə/'])), 'im', 'cả từ viết bằng ký hiệu: giọng máy không đọc được');
  giong = [{ lang: 'en-US' }]; assert.equal(doc(PRON, q, '/əʊ/'), 'im', 'chỉ có giọng Mỹ: âm khác ký hiệu'); giong = [{ lang: 'en-GB' }];
});
test('Hỏi đuôi -ed, -s: từ mẫu phải có đuôi đó', () => {
  const d = A.docChon.cau(PRON, mc('based', ['/d/', '/t/', '/ɪd/'], 1)); assert.deepEqual(['/d/', '/t/', '/ɪd/'].map((x) => d.dap(x).say), ['played', 'worked', 'wanted']);
  assert.equal(doc(PRON, mc('dogs đọc đuôi thế nào?', ['/s/', '/z/', '/ɪz/'], 1), '/z/'), 'pens');
  assert.equal(doc(PRON, mc('walked', ['/t/', '/d/']), '/d/'), 'played', 'chỉ hai ô');
  assert.equal(A.docChon.cau(PRON, { kind: 'dd', p: '', s: 'new {{1}} · car {{2}}', blanks: [['/uː/', ['/ɑː/']], ['/ɑː/', ['/uː/']]] }).sau, 'boot, father', 'nhiều ô: nghe lại lần lượt');
  assert.equal(doc(PRON, mc('Chữ đầu của “zoo” là âm nào?', ['/s/', '/z/'], 1), '/s/'), 'snake', 'không hỏi đuôi');
  assert.equal(doc(PRON, mc('Từ “boots” có âm nào?', ['/uː/', '/ʊ/']), '/uː/'), 'food', 'từ mẫu thêm s vẫn là từ đang hỏi');
  assert.equal(doc(PRON, mc('good', ['/u:/', '/ʊ/']), '/u:/'), 'boot', 'gõ dấu hai chấm thường');
});
test('Không đọc to câu sai, từ không có thật làm mẫu', () => {
  assert.equal(doc(GRA, mc('“Anh ấy luôn yêu nhiếp ảnh.”', ['He loves photography.', 'He’s loving photography.', 'He loving photography.'])), 'sau: He loves photography.');
  assert.equal(doc(GRA, mc('walk (quá khứ)', ['walked', 'walkked', 'walkd'])), 'sau: walked');
  assert.equal(doc(GRA, mc('sit', ['siting', 'sitting', 'siteing'], 1)), 'sau: sitting');
  assert.equal(doc(GRA, mc('nhà của bố mẹ tôi', ['my parent’s house', 'my parents house', 'my parents’ house'], 2)), "sau: my parents' house", 'đọc lên giống nhau');
  assert.equal(doc(GRA, mc('Số nhiều của child là gì?', ['childs', 'children', 'childrens'], 1)), 'sau: children');
  assert.equal(doc(P('Grammar & Pronunciation'), mc('Quá khứ của buy là…', ['buyed', 'bought'], 1)), 'sau: bought');
  assert.equal(doc(VOC, mc('Chọn cách viết đúng của số 40.', ['fourty', 'forty'], 1)), 'sau: forty');
  assert.equal(doc(VOC, mc('Poland → ? (tính từ)', ['Polian', 'Polish'], 1)), 'sau: Polish');
  assert.equal(doc(VOC, mc('Số nào?', ['0912 345 678', 'oh nine'], 1)), 'im');
  assert.equal(doc(GRA, mc('We ___ to the beach last Sunday.', ['go', 'goed', 'went'], 2)), 'sau: went');
  assert.equal(doc(LUYEN, mc('Thứ tự nào?', ['d – b – a', 'b – d – a'])), 'im');
  assert.equal(doc(VOC, mc('Poland → ?', ['Polian', 'Polish', 'Polese'], 1)), 'sau: Polish');
  assert.equal(doc(PRON, mc('Bạn nghe từ nào?', ['ship', 'sheep']), 'ship'), 'ship');
  assert.equal(doc(VOC, { kind: 'fill', p: '', s: 'Phone: {{1}}', blanks: [['0935 482 117']] }), 'im', 'số điện thoại: máy đọc thành số đếm');
});
test('Im: nghe, đọc, đề, tiếng Việt, dài', () => {
  assert.equal(doc(P('Grammar & Listening'), mc('Where is Duc’s wallet?', ['under his chair', 'in his study'], 1, { audio: 'assets/a.mp3' })), 'im', 'câu trong ảnh anh gửi');
  assert.equal(doc(P('Grammar & Listening'), { kind: 'passage', audio: 'assets/a.mp3', text: [], qs: [mc('Where?', ['in his study', 'under his chair'])] }), 'im');
  assert.equal(doc(P('Reading & Grammar'), { kind: 'passage', text: ['Tom lives in York.'], qs: [mc('Where?', ['in York', 'in Hull'])] }), 'im');
  const w1 = ['one', 'two'];
  ['Exam practice', 'Mini-test', 'Strategy', 'Listening', 'Reading', 'Speaking', 'Core Vocabulary'].forEach((n) => assert.equal(doc(P(n), mc('?', w1)), 'im', n));
  assert.equal(doc(P('Vocabulary', { key: 'minitest', doc: 'co' }), mc('?', w1)), 'im', 'mini-test im kể cả khi bật riêng');
  assert.equal(doc(VOC, mc('witness', ['nhân chứng', 'police'])), 'im');
  assert.equal(doc(VOC, mc('?', ['He bought a new car last week.', 'yes'])), 'im');
  assert.equal(doc(PRON, mc('?', ['read', 'red'])), 'im', 'một mặt chữ hai cách đọc');
  assert.equal(doc(LUYEN, mc('Đúng 24/30 câu thì được mấy điểm?', ['24', '25'])), 'im');
});
test('Chỉ đọc đáp án đúng sau khi chấm', () => {
  assert.equal(doc(PRON, mc('banana nhấn ở đâu?', ['BA-na-na', 'ba-NA-na'], 1)), 'sau: banana');
  assert.equal(doc(GRA, mc('Câu nào đúng?', ['It is an old bag.', 'It is a old bag.'])), 'sau: It is an old bag.');
  assert.equal(doc(GRA, { kind: 'fill', p: '', s: 'She{{1}} my teacher.', blanks: [['’s', [], []]] }), 'sau: She\'s my teacher.');
  assert.equal(doc(VOC, { kind: 'open', p: 'fast ↔', a: 'slow' }), 'sau: slow');
  assert.equal(doc(VOC, { kind: 'open', p: 'Dịch', a: 'chậm' }), 'im');
});
test('Bật tắt: học viên, admin, từng phần', () => {
  const q = mc('?', ['aunt', 'uncle']), R = A.RULES;
  A.docChon.doi(); assert.equal(doc(VOC, q), 'im'); assert.equal(A.docChon.coThe(VOC, q), true, 'đang tắt vẫn hiện công tắc để bật lại'); A.docChon.doi(); assert.equal(doc(VOC, q, 'aunt'), 'aunt'); assert.equal(A.docChon.coThe(PRON, mc('nhấn?', ['BA-na-na', 'ba-NA-na'], 1)), false, 'bấm không có tiếng thì không hiện công tắc');
  R.docVocab = false; assert.equal(doc(VOC, q), 'im'); assert.equal(doc(P('Vocabulary', { doc: 'co' }), q, 'aunt'), 'aunt'); R.docVocab = true;
  assert.equal(doc(P('Vocabulary', { doc: 'khong' }), q), 'im'); assert.equal(doc(P('Speaking', { doc: 'co' }), q, 'aunt'), 'aunt');
  R.docChon = false; assert.equal(doc(VOC, q), 'im'); assert.equal(A.docChon.chung(), false); R.docChon = true;
});
