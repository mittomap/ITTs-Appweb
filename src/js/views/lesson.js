/* =========================================================
   Mẹo làm bài của màn học. Màn học (React) ở next/man/bai-hoc/;
   đây chỉ còn phần chọn mẹo nào được hiện, dùng chung với scripts/meo-test.js
   ========================================================= */
(function (A) {
  const partKey = (p) => String(p.key || '').replace(/\d+$/, ''); /* listening2 → listening */
  /* Mini-test, bài kiểm tra: không nhắc sai liền nhau, không hiện mẹo */
  const laTest = A.lessonIsTest = (p) => partKey(p) === 'minitest' || /mini-?\s?test|^kiểm tra/i.test(p.name || '');
  /* Mẹo đứng trên câu hỏi: đúng kỹ năng của hoạt động, và trước khi làm thì không để lộ đáp án (mẹo chứa nguyên văn đáp án của một câu trong hoạt động). Kiểm: scripts/meo-test.js */
  const SK = { speak: /ghi âm|phát âm|đọc to|nói to|khi nói|bài nói|phút nói|giây (mỗi|cho mỗi) câu|speaking|shadowing|\bNói P?\d/i, listen: /\bnghe\b|audio|listening/i, write: /\bviết (bài|thư|email|đoạn|xong|đủ|ít nhất|theo|từng câu)|bài viết|email|writing/i, read: /đọc (lướt|cả bài|cả thư|cả truyện|bài|đoạn|câu hỏi)|reading/i };
  const skillOf = (q) => (['speak', 'pic', 'ar', 'rd'].includes(q.kind) ? 'speak' : ['write', 'mw'].includes(q.kind) ? 'write' : q.audio || q.kind === 'dialogue' ? 'listen' : q.kind === 'passage' && (q.qs || []).length && (q.text || []).length && !q.plain ? 'read' : '');
  A.meoHopKyNang = (h, q) => { const S = Object.keys(SK).filter((k) => SK[k].test((h && h.text) || '')), sk = skillOf(q); return !sk || !S.length || S.includes(sk); }; /* mẹo lần đầu của phần Phát âm không chen vào bài nghe */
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
})(window.App);
