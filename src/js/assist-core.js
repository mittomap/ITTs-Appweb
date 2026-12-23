/* Bộ hiểu câu hỏi của Trợ lý bé: HÀM THUẦN (không đụng DOM, A.*), chạy trên máy học viên, không gọi mạng. scripts/assist-test.js chấm bằng bộ câu hỏi mẫu.
   Mục kiến thức: { id, t (câu hỏi / tên mục), k (cách hỏi khác, ngăn bằng |), x (câu trả lời), ex (kỳ thi của mục, nếu có) }.
   So câu hỏi với TỪNG cách hỏi (không trộn các cách hỏi lại), từ càng hiếm càng nặng; từ lạ trong câu hỏi kéo điểm xuống nên câu ngoài phạm vi không bị trả lời bừa. */
(function (root) {
  const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9%+]+/g, ' ').trim();
  /* Viết tắt, tiếng lóng sinh viên hay gõ */
  const SHORT = { bn: 'bao nhieu', bnh: 'bao nhieu', bnhiu: 'bao nhieu', bnhieu: 'bao nhieu', nhiu: 'nhieu', hp: 'hoc phi', ko: 'khong', k: 'khong', kg: 'khong', hok: 'khong', hong: 'khong', hem: 'khong', kh: 'khong', khum: 'khong', hk: 'khong', dc: 'duoc', dk: 'duoc', dky: 'dang ky', dki: 'dang ky', ck: 'chuyen khoan', mk: 'mat khau', pass: 'mat khau', password: 'mat khau', tk: 'tai khoan', acc: 'tai khoan', account: 'tai khoan', sdt: 'so dien thoai', dt: 'dien thoai', dthoai: 'dien thoai', fone: 'dien thoai', phone: 'dien thoai', ios: 'dien thoai', iphone: 'dien thoai', android: 'dien thoai', laptop: 'may tinh', pc: 'may tinh', bt: 'bai tap', btvn: 'bai tap ve nha', tl: 'tra loi', ntn: 'the nao', vs: 'voi', gv: 'giao vien', tt: 'trung tam', dd: 'dia diem', dchi: 'dia chi', stk: 'so tai khoan', sp: 'speaking', wr: 'writing', bh: 'bao gio', bjo: 'bay gio', j: 'gi', ji: 'gi', dz: 'vay', z: 'vay', trc: 'truoc', ns: 'noi', nc: 'noi chuyen', sv: 'sinh vien', thag: 'thang', vtep: 'vstep', vstp: 'vstep', aptit: 'aptis', apis: 'aptis', atis: 'aptis', toiec: 'toeic', toic: 'toeic', toec: 'toeic', mentro: 'mentor', coi: 'xem', lon: 'nham', trat: 'sai', le: 'nhanh', part: 'phan', vo: 'vao', rep: 'tra loi', bua: 'hom', code: 'ma giam gia', key: 'dap an', free: 'mien phi', metor: 'mentor', sale: 'giam gia', voucher: 'ma giam gia', ap: 'app', web: 'app', website: 'app', refund: 'hoan tien', audio: 'am thanh', test: 'kiem tra', mock: 'thi thu' };
  /* Cách nói khác nhau của cùng một ý, gom về một từ */
  const SAME = [['hoc phi|chi phi|gia tien|gia ca|muc gia|phi hoc|tien hoc|gia khoa hoc|gia khoa|bang gia|bao nhieu tien|het bao nhieu|ton bao nhieu|nhieu tien|gia ca', 'gia'], ['chuyen khoan|chuyen tien|thanh toan|tra tien|dong tien|nap tien|nop tien|quet qr|ma qr|momo', 'thanhtoan'], ['mat khau', 'matkhau'], ['tai khoan', 'taikhoan'], ['dien thoai', 'dienthoai'], ['bao nhieu|may', 'baonhieu'], ['dang ky', 'dangky'], ['dang nhap|log in|login', 'dangnhap'], ['hoc thu|dung thu|xem thu|trai nghiem|thu mien phi|thu truoc', 'hocthu'], ['thi thu', 'thithu'], ['luyen tap', 'luyentap'], ['luyen de|de luyen', 'deluyen'], ['mien phi', 'mienphi'], ['hoan tien|hoan lai tien|tra lai tien|lay lai tien|hoan hoc phi|hoan lai|doi tra tien', 'hoantien'], ['bao luu|tam dung|tam ngung|tam nghi', 'baoluu'], ['gia han', 'giahan'], ['het han|qua han', 'hethan'], ['giam gia|khuyen mai|uu dai|ma giam|giam hoc phi', 'uudai'], ['(?:buoi|lop|ca) toi|ban dem|dem khuya', 'buoitoi'], ['bao gio|khi nao|luc nao|hom nao', 'baogio'], ['cau truc|format|cau tao', 'cautruc'], ['tien do', 'tiendo'], ['tu vung|tu moi|vocab', 'tuvung'], ['ngu phap|grammar', 'nguphap'], ['chung chi|bang cap', 'chungchi'], ['dia chi|dia diem|co so', 'diachi'], ['lien he|lien lac|goi cho', 'lienhe'], ['tu van', 'tuvan'], ['lo trinh', 'lotrinh'], ['trinh do|dau vao', 'trinhdo'], ['cai dat|tai app|tai ve|cai app|download|tai xuong', 'caidat'], ['am thanh|loa|tieng dong', 'amthanh'], ['cau sai|lam sai', 'causai'], ['viet noi|noi viet', 'viet noi'], ['writing', 'viet'], ['speaking', 'noi'], ['listening', 'nghe'], ['reading', 'doc'], ['cap toc|nuoc rut|nhanh', 'nhanh'], ['giao vien|thay co|thay|co giao', 'giaovien'], ['cam ket|dam bao|bao dam|bao dau|chac chan', 'camket'], ['do|dau', 'dau']].map(([a, b]) => [new RegExp(' (?:' + a + ')(?= )', 'g'), ' ' + b]);
  const plain = (s) => {
    let t = ' ' + norm(String(s || '').replace(/(?:(?:buổi|lớp|ca|học)\s+)?tối(?!\s*(?:đa|thiểu|ưu))/gi, ' buoitoi ').replace(/(\d+)\s*(?:t|th|thg)(?=\s|$|[?.,!])/gi, '$1 thang').replace(/([a-zA-Z])\1{2,}/g, '$1')).split(' ').map((w) => SHORT[w] || w).join(' ') + ' ';
    SAME.forEach(([r, b]) => { t = t.replace(r, b); }); return t.replace(/ +/g, ' ').trim();
  };
  /* Từ đệm: bỏ hẳn. Từ hỏi: giữ nhưng rất nhẹ */
  const STOP = new Set('a ah ha hen he hihi vay z nhi nha nhe nhen voi oi ui ad admin shop be cam dao thi la ma cung nua the roi di cho xin giup dum ho em e anh chi c b m minh t toi tui tao ban cac cau vui long lam on dang da se neu hay va cua o tren trong nay kia do day ay nhu cai con nhung ra vao len xuong nen ban_than nguoi_ta cam_on day_du alo hi hello chao'.split(' '));
  const WEAK = { khong: .25, co: .15, duoc: .25, gi: .25, nao: .3, sao: .3, lam: .3, bao: .4, baonhieu: .6, cach: .3, can: .35, muon: .3, phai: .3, hoi: .3, biet: .3, app: .35, xem: .5, mot: .3, '1': .4, bi: .3, chua: .5, nhieu: .4, dung: .5, ve: .3, tu: .4, voi: .2, moi: .3, thi: .7, hoc: .6, khoa: .6, bai: .6, goi: .7, de: .6, mua: .8, nhu: .2, dau: .5, het: .6, dang: .3, khac: .7, noi: .6, tot: .5, that: .8, phan: .6, buoi: .7, thang: .7, kieu: .3, giai: .7, thich: .6 };
  const toks = (s) => plain(s).split(' ').filter((w) => w && !STOP.has(w));
  /* Gõ sai một chữ: chỉ xét từ dài từ 5 chữ để không nhận nhầm từ ngắn */
  const near = (a, b) => {
    if (a === b) return true; const m = Math.min(a.length, b.length); if (m < 5 || Math.abs(a.length - b.length) > 1 || /\d/.test(a + b)) return false;
    let i = 0; while (i < m && a[i] === b[i]) i++; let j = 0; while (j < m - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
    const x = a.length - i - j, y = b.length - i - j; return (x <= 1 && y <= 1) || (x === 2 && y === 2 && a[i] === b[i + 1] && a[i + 1] === b[i]);
  };
  const EX = ['vstep', 'aptis', 'toeic', 'ielts'];

  const index = (kb) => {
    const df = {}, D = kb.map((e) => { const ph = [e.t].concat(String(e.k || '').split('|').flatMap((x) => (/(?:^| )buổi(?! (?:sáng|trưa|chiều|tối))/.test(x) ? [x, x.replace(/buổi(?: học)?(?= |$)/g, 'bài học')] : [x])) /* người hỏi gọi buổi hay bài đều hiểu */).map((s) => ({ s: s.trim(), p: plain(s), T: [...new Set(toks(s))] })).filter((p) => p.p); new Set(ph.flatMap((p) => p.T)).forEach((w) => { df[w] = (df[w] || 0) + 1; }); return { e, ph }; });
    const N = Math.max(1, kb.length), idf = (w) => (WEAK[w] != null ? WEAK[w] : df[w] ? .8 + .35 * Math.log(N / df[w]) : 2.2), voc = Object.keys(df);
    return { D, idf, voc, df };
  };
  const fix = (I, T) => T.map((w) => (I.df[w] || WEAK[w] != null ? w : I.voc.find((v) => near(w, v)) || w));
  /* Điểm khớp giữa một mệnh đề và một cách hỏi: 0 đến 1 */
  const score = (I, Q, p) => {
    const P = p.T; if (!P.length || !Q.length) return 0; let q = 0, h = 0, t = 0, g = 0; Q.forEach((w) => { const v = I.idf(w); q += v; if (P.includes(w)) h += v; }); P.forEach((w) => { const v = I.idf(w); t += v; if (Q.includes(w)) g += v; });
    if (!h) return 0; const qc = h / q, pc = g / t; let s = (qc * pc) / (.45 * qc + .55 * pc); if (g < .7) s *= .5; /* chỉ trùng từ nhẹ */
    /* Cả cách hỏi (đủ nặng) nằm trọn trong câu kể dài dòng: vẫn là câu đó */
    const st = P.filter((w) => I.idf(w) >= .9 && !EX.includes(w)).length; if (pc > .97 && st >= 2 || pc > .97 && st && P.length > 2 && t >= 2.4) s = Math.max(s, Q.some((w) => I.idf(w) === 2.2) ? .57 : .63); return s;
  };
  const clauses = (q) => { const C = String(q || '').split(/[.,;!?\n]+|\s(?:nhưng|nhung|mà|tại|vì|vi|do)\s/i).map((x) => x.trim()).filter((x) => x.length > 2); return C.length > 1 ? [[q, 1]].concat(C.map((c) => [c, .93])) : [[q, 1]]; };
  /* Tìm n mục hợp nhất: [{ e, s }], s từ 0 đến 1. prefer: kỳ thi của người hỏi (chỉ có một kỳ thi thì ưu tiên mục của kỳ thi đó) */
  const search = (I, q, n, prefer) => {
    const C = clauses(q).map(([c, w]) => [fix(I, [...new Set(toks(c))]), w]).filter((c) => c[0].length), all = plain(q).split(' '), ask = EX.filter((x) => all.includes(x));
    if (!C.length) return [];
    return I.D.map((d) => {
      let s = 0; for (const [T, w] of C) for (const p of d.ph) s = Math.max(s, w * score(I, T, p));
      const x = String(d.e.ex || '').toLowerCase(); if (x && ask.length && !ask.includes(x)) s = 0; else if (x && ask.includes(x)) s *= 1.06; else if (x && !ask.length) s *= prefer && prefer.toLowerCase() === x ? 1.04 : .96;
      if (ask.includes('ielts') && !/ielts/.test(plain(d.e.t))) s = 0;
      return { e: d.e, s: Math.min(1, s) };
    }).filter((r) => r.s > .2).sort((a, b) => b.s - a.s).slice(0, n || 5);
  };
  /* Phần câu hỏi mà mục đó hiểu được, 0 đến 1 (tính trên cả câu, gộp mọi cách hỏi của mục). Thấp nghĩa là người hỏi còn nói chuyện khác: đưa ra để chọn, không trả lời thẳng */
  const cover = (I, q, e) => {
    const d = I.D.find((x) => x.e === e), U = new Set(d ? d.ph.flatMap((p) => p.T) : []); let a = 0, h = 0;
    fix(I, [...new Set(toks(q))]).forEach((w) => { const v = I.idf(w); a += v; if (U.has(w)) h += v; }); return a ? h / a : 0;
  };
  const COVER = .7;
  const strip = (s) => plain(s).split(' ').filter((w) => !STOP.has(w)).join(' ');
  /* Trùng khít một cách hỏi đã soạn (bỏ dấu, từ đệm) */
  const odd = (I, q) => fix(I, toks(q)).some((w) => I.idf(w) === 2.2 && !/^\d+$/.test(w));
  const exact = (I, q) => { const P = strip(q); if (!P) return null; const d = I.D.find((x) => x.ph.some((p) => p.T.length && strip(p.s) === P)); return d ? d.e : null; };

  /* Hỏi giá gói tháng, không lẫn chuyện khác: { exam ('' khi chưa nói kỳ thi), n } */
  const NUM = { mot: 1, hai: 2, ba: 3, bon: 4, nam: 5, sau: 6, bay: 7, tam: 8, chin: 9, muoi: 10 };
  const priceAsk = (q, exams, max) => {
    const P = plain(q); if (P.length > 90 || !/\b(gia|baonhieu|tien|thanhtoan)\b/.test(P)) return null;
    if (/mentor|module|le phi|uudai|hoantien|re hon|dat hon|so voi|con lai|chuyen khoan|ielts|buoi|baoluu|gio|bai|giaovien|thue|tai nha|phong|offline|moi thang|thang nay|thang truoc|thang sau|hethan|giahan/.test(P)) return null;
    const m = [...P.matchAll(/\b(\d{1,2}|mot|hai|ba|bon|nam|sau|bay|tam|chin|muoi) thang\b/g)]; if (m.length !== 1) return null;
    const n = +(NUM[m[0][1]] || m[0][1]); if (n < 1) return null; const over = n > max;
    if (!/\bgia\b|tien/.test(P) && !/thang (?:la |het |thi )?baonhieu/.test(P)) return null;
    const W = P.split(' '), ex = exams.filter((e) => W.includes(e.toLowerCase())); return ex.length > 1 ? null : { exam: ex[0] || '', n: Math.min(n, max), over };
  };
  /* Loại câu không trả lời từ kho: 'bai' hỏi kiến thức, nhờ dịch, chữa bài (chuyển Mentor); 'nguoi' việc phải có người xử lý (chuyển tư vấn viên) */
  const kind = (q) => {
    const P = plain(q), raw = String(q || '').toLowerCase(), en = (raw.match(/\b(?:the|is|are|was|were|have|has|been|used|an|of|and|because|which|that|although|despite|she|he|they|we|you|my|your|dear|this|when|although|don't|doesn't|will|would|should|could|for|with|about)\b/g) || []).length;
    if (/\bsao (?:lai )?(?:chon|la|khoanh|ra) (?:dap an |cau )?[abcd]\b|\bcau nay (?:sao|tai|vi|lam|chon|giai)|(?:giai thich|giang) (?:.* )?(?:cau|bai|cho) nay|khong hieu (?:cau|bai|cho|doan) nay/.test(norm(q))) return 'bai';
    if (en >= 2 || /\bnghia la|nghia cua|dich (?:giup|cau|doan|bai|sang|ho|dum|sang)|\b(?:chua|sua|cham|viet|lam|giai) (?:.* )?(?:giup|ho|dum)\b|(?:sua|chua) (?:loi )?(?:nguphap|bai viet|cau)|cong thuc|\bthi (?:hien tai|qua khu|tuong lai)|hien tai (?:don|hoan|tiep)|qua khu (?:don|hoan|tiep)|dieu kien loai|menh de|mao tu|gioi tu|bi dong|trong am|phat am (?:chu|tu)|dong nghia|template|bai mau|meo |tu tu |giai thich .*cau|cau \d+ (?:chon|dap an|sao|.*sao .*dap an)|(?:xin|cho) .*\d+ tuvung|dan y|mo bai|ket bai|\bvi du ve|dat cau|ngu phap|nguphap .*(?:the nao|la gi|dung)|cach dung (?:tu|cau truc|thi)|phan biet|tu vung (?:chu de|ve)/.test(P)) return 'bai';
    if (/gap nguoi that|(?:noi chuyen|chat|gap) (?:voi |truc tiep )?(?:nguoi|nhan vien)|lua dao|khieu nai|buc xuc|boi thuong|thai do|that vong|chan qua|to cao|kien |lam an/.test(P) || /thanhtoan .*(?:nham|xong|mat)|thanhtoan (?:roi|sai)|da thanhtoan/.test(P) && !/tu (?:dong )?(?:tru|giahan)/.test(P)) return 'nguoi';
    /* Tiền bị trừ sai, chuyển dư; đòi hủy, không muốn học hay mua nữa: phải có người xem */
    if (/bi tru (?:tien|hai|2)|tru (?:tien )?(?:2|hai|may) lan|tru tien (?:nham|sai)|\bbi (?:mat|lech) tien\b|(?:du|thua) tien\b|chuyen (?:du|thua)|\bhuy (?:goi|don|khoa|dang ky|mua)|khong (?:muon|thich) (?:mua|hoc|dung|dang ky)|thoi khong (?:mua|hoc)/.test(norm(q).replace(/\b(?:ko|k|hok|hong)\b/g, 'khong')) && !/hoantien|so bi|tu (?:dong )?tru/.test(P)) return 'nguoi';
    return '';
  };
  /* Chuyện phiếm, gõ chơi: không chuyển ai, không ghi lại */
  const chat = (q) => /\btroi (?:dep|mua|nong|lanh)|chuyen cuoi|ke chuyen|\bhat (?:cho|di|bai)|nguoi yeu|co bo chua|yeu (?:be|em|anh|minh|toi)|\bcrush\b|buon qua|chan (?:qua|doi)|an com|\ban gi\b|ngu ngon|di choi|dep trai|xinh gai|choi game|bong da|thoi tiet|may tuoi/.test(norm(q));
  /* "không cần học thử", "chưa muốn mua": câu phủ định thì không trả lời như câu khẳng định */
  const neg = (q) => { const P = norm(q).replace(/\b(?:ko|k|hok|hong)\b/g, 'khong'); return /^(?:\S+ ){0,3}(?:khong|chua|chang) (?:can|muon|thich|them) /.test(P) && !/ (?:khong|chua|duoc khong|sao|the nao)$/.test(P); };
  /* Che email, số điện thoại, số tài khoản trước khi lưu câu hỏi */
  const mask = (s) => String(s || '').replace(/[^\s@<>]+@[^\s@<>]+\.[a-z]{2,}/gi, '[email]').replace(/(?:\+?\d[\s.-]?){9,}/g, '[số] ').trim();
  /* Quyết định: { do: 'tl', e } trả lời; { do: 'chon', L } đưa 2 đến 3 câu gần giống; { do: 'bai' | 'nguoi' | 'khong' } chuyển người thật */
  const HI = .74, MID = .54, GAP = .045;
  const decide = (I, q, prefer, block) => {
    const x = exact(I, q); if (x) return { do: 'tl', e: x, s: 1 };
    const Pb = ' ' + plain(q) + ' '; if (String(block || '').split(/[\n|]+/).map(plain).some((b) => b && Pb.includes(' ' + b + ' '))) return { do: 'nguoi' };
    const R = search(I, q, 6, prefer), a = R[0], b = R.find((r, i) => i && !(r.e.same && a.e.same === r.e.same)), k = kind(q);
    if (k === 'bai') return a && a.s >= .86 ? { do: 'tl', e: a.e, s: a.s } : { do: 'bai' };
    if (k === 'nguoi') { const h = R.find((r) => r.e.human && r.s >= .5); return h ? { do: 'tl', e: h.e, s: h.s } : { do: 'nguoi' }; }
    if (!k && chat(q) && (!a || a.s < .9)) return { do: 'ngoai' };
    if (!a) return { do: toks(q).length < 3 ? 'ngoai' : 'khong' };
    const un = odd(I, q), sure = !neg(q) && cover(I, q, a.e) >= COVER; if (sure && a.s >= (un ? .86 : HI) && (!b || a.s - b.s >= GAP || a.s >= .9)) return { do: 'tl', e: a.e, s: a.s };
    const L = R.filter((r) => r.s >= Math.max(MID - .06, a.s - .2)); if (a.s >= .6 && L.length === 1 && !un && sure) return { do: 'tl', e: a.e, s: a.s };
    if (a.s >= MID) return { do: 'chon', L: L.slice(0, 3).map((r) => r.e), s: a.s };
    return { do: 'khong', s: a.s };
  };

  const API = { norm, plain, toks, index, search, exact, priceAsk, kind, mask, decide };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.App.assistCore = API;
})(typeof window !== 'undefined' ? window : this);
