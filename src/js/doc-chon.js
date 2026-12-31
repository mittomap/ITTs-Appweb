/* Đọc đáp án khi bấm chọn (anh, 29/12/2026): chỉ ở màn học. Màn học hỏi A.docChon.cau(phần, câu) xem câu này đọc gì; Luyện tập, Thi thử, mini-test không gọi tới.
   Câu nào đọc:
   - Phần Phát âm, Từ vựng, Ngữ pháp, Luyện tập (ôn tập, bài về nhà); trình soạn đặt riêng từng phần được (phần.doc: 'co' | 'khong').
   - Câu có đoạn nghe thì im, trừ câu chọn ký hiệu âm. Câu kèm bài đọc thì im.
   - Đáp án là tiếng Anh, ngắn (RULES.docMax từ). Có một đáp án tiếng Việt hay quá dài thì cả câu im.
   - Ký hiệu âm (/əʊ/): đọc từ mẫu có âm đó (RULES.docAm; hỏi đuôi -ed, -s thì RULES.docAmDuoi), từ mẫu in cạnh hình loa.
   Đọc lúc nào: kieu 'chon' đọc khi bấm chọn, chọn sai thì đọc đáp án đúng sau khi chấm; kieu 'sau' chỉ đọc đáp án đúng sau khi chấm
   (tự gõ, trọng âm, đáp án là câu trọn vẹn, chỉ khác cách viết, biến đổi từ, chọn câu đúng / câu sai: đọc lúc bấm thì đọc nhầm hoặc đọc mẫu câu sai).
   Giọng: giọng tiếng Anh của trình duyệt (A.tts). Kiểm: test/don-vi/doc-chon.test.cjs, scripts/doc-chon-test.js */
(function (A) {
  const VN = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i, IPA = /[əɪʊɔæʃʒθðŋːˈʌɜɑɒ]/;
  const CAU = 12; /* câu đọc sau khi chấm dài nhất mấy từ */
  /* Một mặt chữ hai cách đọc: máy có thể đọc ngược đáp án. Phần Phát âm thì cả câu im, phần khác chỉ bỏ từ đứng một mình */
  const HAI = /^(read|live|lives|lead|wind|tear|tears|close|use|record|present|object|content|desert|minute|row|bow|export|import|permit|contract|conduct|project|produce|rebel|refuse|increase|decrease|excuse)$/i;
  const so = (s) => (String(s).match(/[a-z0-9]+(['’.-][a-z0-9]+)*/gi) || []).length;
  const bo = (s) => String(s == null ? '' : s).replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '').replace(/[’‘]/g, "'").replace(/[“”"]/g, '').replace(/\s+/g, ' ').trim();
  const prof = () => { const s = A.store.get(); return (s.profile = s.profile || {}); };
  const am = (ten) => { const o = {}; String(A.rule(ten) || '').split(/[;\n]/).forEach((x) => { const [k, v] = x.split(':'); if (v) o[k.trim()] = v.split(',').map((w) => w.trim()).filter(Boolean); }); return o; };

  /* Hỏi đuôi -ed, -s: "tie", "dog" có âm ở đầu từ, không giúp gì; đọc từ có đuôi đó (worked, played, wanted) */
  const DUOI = [['t', 'd', 'ɪd', 'id'], ['s', 'z', 'ɪz', 'iz']], laDuoi = (O, hoi, tu) => {
    const K = O.map((x) => (String(x).match(/\/([^/\s]+)\//) || [])[1]).filter(Boolean);
    return K.length > 1 && DUOI.some((D) => K.every((k) => D.includes(k))) && (K.some((k) => /^[ɪi]/.test(k)) || /đuôi|(âm|chữ|phần) cuối|-e?[sd]\b/i.test(hoi) || /^[a-z]+(ed|s)$/i.test(tu));
  };
  /* Hai đáp án chỉ khác cách viết (walked, walkked, walkd; sitting, siteing): đọc lên là đọc từ sai */
  const xuong = (s) => { const t = s.toLowerCase().replace(/ie(?=[ds]$)/, 'y').replace(/(.)\1+/g, '$1').replace(/e(?=(d|s|r|st|ing|ly)$)/, ''); return t.length > 3 ? t : s; };

  /* Giọng Anh-Anh: ký hiệu trong bài là kiểu Anh, giọng Mỹ đọc "phone", "car" khác hẳn âm đang hỏi */
  const giong = () => { try { return window.speechSynthesis.getVoices() || []; } catch (e) { return []; } };
  giong(); /* gọi sớm để trình duyệt tải danh sách giọng; tải xong thì màn học vẽ lại (voiceschanged ở may.ts) */
  const coAnh = () => { const g = giong(); return A.tts.ok && (!g.length || g.some((v) => /^en/i.test(v.lang))); }, coGB = () => giong().some((v) => /^en[-_]GB/i.test(v.lang));

  const soDai = (s) => /\d{5}/.test(String(s).replace(/[\s.-]/g, '')); /* số điện thoại: máy đọc thành số đếm */
  /* Đề hỏi chính dạng của từ: ô sai là từ không có thật (childs, goed, fourty) */
  const HOI_DANG = /số nhiều|quá khứ|so sánh|cách viết|viết đúng|dạng|thêm -|biến đổi|plural|past (form|simple|tense)/i;

  /* Từ sai hay gặp trong ô nhiễu, đề không nhắc gì tới dạng từ (We ___ to the beach: goed) */
  const SAI_TU = /\b((go|eat|buy|come|see|take|make|think|teach|catch|bring|write|drive|speak|break|choose|wake|give|get|meet|leave|sleep|feel|keep|tell|sell|find|run|swim|sing|drink|begin|know|grow|fly|wear|spend|send|build|lose|win|say|pay|forget|understand|steal|hold|stand|sit|bought|went|ate|saw|took|made)(e?d)|(child|man|woman|foot|tooth|sheep|advice|furniture|information|homework|luggage|equipment|knowledge)s|childrens|gooder|goodest|badder|fourty)\b/i;

  /* Loại phần, theo tên phần */
  const nhom = (p) => {
    const t = String((p && p.name) || '');
    if (A.lessonIsTest(p) || /exam|strategy|^core\b|chiến lược|^(vstep|aptis|toeic)\b|kiểm tra/i.test(t)) return 'thi';
    if (/pron|phát âm/i.test(t)) return 'docPron';
    if (/vocab|từ vựng/i.test(t)) return 'docVocab';
    if (/grammar|ngữ pháp|lỗi hay/i.test(t)) return 'docGrammar';
    if (/listen|read|speak|writ|nghe|đọc|nói|viết/i.test(t)) return 'kyNang';
    return /practi[cs]e|review|task|về nhà|luyện tập|homework|production/i.test(t) ? 'docLuyen' : 'khac';
  };
  const phanDoc = (p) => { const k = nhom(p); if (k === 'thi' || p.doc === 'khong') return ''; return p.doc === 'co' || (/^doc/.test(k) && A.rule(k) !== false) ? k : ''; };

  /* Một đáp án đọc thế nào. false: có nó thì cả câu im; null: riêng ô này không đọc */
  function dap(x, hoi, AM) {
    let t = bo(x).replace(/\/[^/\s]+\//g, (k) => k.replace(/:/g, 'ː')); if (!t) return null;
    const m = t.match(/\/([^/\s]+)\//g);
    if (m && m.length === 1 && (IPA.test(m[0]) || AM[m[0].slice(1, -1)])) {
      const k = m[0].slice(1, -1), con = bo(t.replace(m[0], ' ').replace(/[()]/g, ' ').replace(/(^|\s)(như|trong)(?=\s)/g, ' '));
      if (/^[a-z]+$/i.test(con) && !/^(rung|dai|ngan)$/i.test(con)) return { say: con, am: 1 };
      if (con && !VN.test(con) && con !== 'rung') return false;
      const w = (AM[k] || []).find((v) => !new RegExp('\\b' + v + '(s|es|ed|ing)?\\b', 'i').test(hoi)); return w ? { say: w, nho: w, am: 1 } : false;
    }
    if (IPA.test(t)) return false;
    t = t.replace(/^[a-z]+: (?=\S*-)/i, '').replace(/^[a-h] (?=[A-Z0-9])/, ''); /* "mosquito: mos-QUI-to", "b 30" */
    t = t.replace(/\s*\(([^)]*)\)/g, (a, b) => (VN.test(b) ? '' : a)).trim();
    if (VN.test(t)) return false;
    if (/[_→=@‿+]/.test(t) || /^[a-h](\s*[–—,-]\s*[a-h])+$/i.test(t)) return false; /* thứ tự ý: d – b – a */
    if (/^['–—-]/.test(t) || !/[a-z0-9]/i.test(t) || (/^[a-z]$/i.test(t) && !/^[ai]$/i.test(t))) return null;
    if (soDai(t)) return null;
    if (so(t) > (+A.rule('docMax') || 5)) return false;
    if (/[a-z]-[A-Z]{2}|[A-Z]{2}-[a-z]/.test(t)) return { say: t.replace(/-/g, '').toLowerCase(), nhan: 1 };
    t = t.replace(/\s*\/\s*/g, ', ').replace(/…|\.{3}/g, ' ').replace(/\s+(?=[ ,?.!])/g, '').trim();
    return t ? { say: t, cau: /^[A-Z].*[.?!]$/.test(t), dai: so(t) > 3 } : null;
  }
  /* Câu đọc sau khi chấm cho ô điền: cả câu đã điền nếu ngắn và là tiếng Anh, không thì riêng từ đúng */
  function daDien(q, ds) {
    const c = bo(String(q.s || '').replace(/\s*\{\{\s*[^}]*\}\}/g, (g) => { const v = String(ds.shift() || '').replace(/^[–—-]$/, ''); return (/^\s/.test(g) && !/^['’]/.test(v) ? ' ' : '') + v; }).replace(/\([^)]*\)/g, ' ')).replace(/\s+([.,?!])/g, '$1');
    return !VN.test(c) && !/[→=·_{]|\d\s*\./.test(c) && !IPA.test(c) && so(c) > 2 && so(c) <= CAU && !soDai(c) && !/\//.test(c) ? c : '';
  }
  const rieng = (x) => { const t = bo(x).replace(/\s*\/\s*.*$/, ''); return t.length > 1 && /^[a-z]/i.test(t) && !VN.test(t) && !IPA.test(t) && so(t) <= CAU ? t : ''; };

  /* Trang có bài đọc tiếng Anh: có câu dài là bài đọc, không phải bảng lý thuyết */
  const baiDoc = (q0, q) => {
    const t = q0.kind === 'passage' ? q0.text || [] : [];
    if (t.length && !q0.plain) return true;
    return [...t, ...((q.passage || {}).text || []), q.ctx, q.p, q0.p].some((x) => { const s = String(x || ''); return !/^\s*\|/.test(s) && s.split('\n').some((d) => !VN.test(d) && so(d) > 20); }) || !!q.passage;
  };

  function cau(p, q0, boTat) {
    if (!q0 || !(boTat ? chung() : bat()) || A.PV) return null;
    const N = phanDoc(p); if (!N) return null;
    const q = q0.kind === 'passage' ? (q0.qs || [])[0] : q0; if (!q || (q0.kind === 'passage' && q0.qs.length !== 1) || baiDoc(q0, q)) return null;
    const nghe = !!(q.audio || q0.audio), hoi = [q0.p, q.p, q.s, q.ctx, q.instr].join(' '), K = q.kind, B = q.blanks || [], chip = K === 'fill' && B.some((b) => (b[2] || []).length);
    /* Tự gõ */
    if ((K === 'fill' && !chip) || K === 'open' || K === 'type') {
      if (nghe) return null;
      const A1 = K === 'fill' ? B.map((b) => b[0]) : [q.a || (q.acc || [])[0]], s = (K === 'fill' && daDien(q, A1.slice())) || (A1.length === 1 ? rieng(A1[0]) : '');
      return s && !(HAI.test(s) && N === 'docPron') && !/^read$/i.test(s) ? { kieu: 'sau', go: true, sau: s, dap: () => null } : null;
    }
    const O = ['mc', 'theory', 'ms'].includes(K) ? q.opts || [] : K === 'dd' ? B.flatMap((b) => [b[0], ...(b[1] || [])]) : chip ? B.flatMap((b) => [b[0], ...(b[2] || [])]) : [];
    if (!O.length) return null;
    const AM = am('docAm'), M = new Map(); if (laDuoi(O, hoi, bo(q.p || q.s))) Object.assign(AM, am('docAmDuoi'));
    for (const x of O) { const k = String(x); if (M.has(k)) continue; const r = dap(x, hoi, AM); if (r === false) return null; M.set(k, r && !r.am && HAI.test(r.say) ? (N === 'docPron' ? { hai: 1 } : /^(read|live|lives)$/i.test(r.say) ? null : r) : r); }
    const R = [...M.values()].filter(Boolean);
    if (R.length < 2 || R.some((r) => r.hai) || R.every((r) => /^[A-C]?[\d.,:%\s–-]+$/.test(r.say))) return null;
    if (R.some((r) => r.nhan && HAI.test(r.say))) return null;
    const kh = R.some((r) => r.am); if (kh && !(R.every((r) => r.am) && coGB())) return null;
    if (nghe && !kh) return null;
    const trung = new Set(R.map((r) => r.say.toLowerCase().replace(/'/g, ''))).size < R.length,
      soi = /chính tả/i.test(hoi) || (/đúng|sai|lỗi|sửa|correct|wrong/i.test(hoi) && R.some((r) => r.cau || (r.dai && /câu|cụm|lỗi|sửa/i.test(hoi))));
    const dung = K === 'ms' ? null : ['mc', 'theory'].includes(K) ? M.get(String(q.opts[q.a])) : B.length === 1 ? M.get(String(B[0][0])) : null,
      cacO = K === 'dd' && B.length > 1 ? B.map((b) => (M.get(String(b[0])) || {}).say) : [], noiO = cacO.length && cacO.every(Boolean) && new Set(cacO).size === cacO.length /* bài xếp nhóm: đọc "food, food, food, places..." không giúp gì */ && so(cacO.join(' ')) <= CAU ? cacO.join(', ') : ''; /* nhiều ô thả xuống: đọc lần lượt từng đáp án đúng */
    const sau = nghe ? '' : (['dd', 'fill'].includes(K) && !kh && daDien(q, B.map((b) => b[0]))) || (dung ? dung.say : noiO);
    if (trung && !kh) return sau ? { kieu: 'sau', sau, dap: () => null } : null;
    /* Từ hai đáp án là câu trọn vẹn, chỉ khác cách viết, hay đề biến đổi từ (thin → ?): ô sai là câu sai, từ không có thật, đọc lên thành đọc mẫu cái sai */
    const saiMau = !kh && (HOI_DANG.test(hoi) || O.some((x) => SAI_TU.test(x)) || R.filter((r) => r.cau).length > 1 || ((N !== 'docPron' || /grammar|vocab|ngữ pháp|từ vựng/i.test(p.name) || !/âm|vần|nghe/i.test(hoi)) && new Set(R.map((r) => xuong(r.say))).size < R.length) || /(→|->)\s*(\?|_+|…|\.{3}|\{\{)?\s*(\([^)]*\))?\s*$/.test(bo([q.p, q.s].filter(Boolean).join(' '))));
    if (soi || saiMau) return sau ? { kieu: 'sau', sau, dap: () => null } : null;
    return { kieu: 'chon', sau, dap: (x) => M.get(String(x)) || null };
  }
  const chung = () => A.rule('docChon') !== false && coAnh(), bat = () => chung() && !prof().docOff;

  let hen = 0;
  const noi = (s) => { if (!s) return false; clearTimeout(hen); A.docChon.last = s; A.docChon.n = (A.docChon.n || 0) + 1; return A.tts.play(s, null); };
  A.docChon = {
    chung, bat, cau, nhom,
    /* Công tắc trên câu chỉ hiện khi bấm ô nào đó là có tiếng; đang tắt vẫn hiện để bật lại. Câu chỉ đọc sau khi chấm thì cố ý không hiện (công tắc ghi "khi chọn" mà bấm không kêu thì tưởng hỏng), tắt ở mục lục, Hồ sơ */
    coThe(p, q) { const r = cau(p, q, true); return !!r && r.kieu === 'chon'; },
    doi() { const p = prof(); if (p.docOff) delete p.docOff; else p.docOff = true; A.store.save(); if (p.docOff) this.dung(); },
    /* Bấm chọn một đáp án. Đoạn nghe đang phát thì không chen vào */
    chon(d, x, dangNghe) { const r = d && d.kieu === 'chon' && !dangNghe && d.dap(x); return r ? noi(r.say) : false; },
    /* Sau khi chấm: đợi tiếng báo đúng, sai kêu xong. Safari chỉ cho đọc trễ khi đã đọc một lần ngay lúc bấm, nên mồi một câu rỗng */
    cham(d, dung) {
      clearTimeout(hen); if (!d || !d.sau || (d.kieu === 'chon' && dung)) return false;
      try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch (e) { /* bỏ qua */ }
      hen = setTimeout(() => noi(d.sau), 700); return true;
    },
    nghe: (d) => noi(d && d.sau),
    dung() { clearTimeout(hen); A.tts.stop(); },
    huy() { clearTimeout(hen); },
    /* Hình loa ở cuối ô, kèm từ mẫu khi ô là ký hiệu âm */
    loa(d, x) { const r = d && d.kieu === 'chon' && d.dap(x); return r ? `<span class="opt-loa ml-auto pl-1.5 inline-flex items-center gap-1.25 flex-none text-mute [&_small]:text-13 [&_small]:font-medium" aria-hidden="true">${r.nho ? `<small>${A.esc(r.nho)}</small>` : ''}${A.icon.volume(16)}</span>` : ''; }
  };
})(window.App = window.App || {});
