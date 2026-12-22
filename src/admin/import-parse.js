/* Tách tài liệu (Word, Excel, CSV, văn bản kiểu handout) thành câu hỏi đúng cấu trúc dữ liệu của app.
   Dùng ở 2 nơi:
   - trình soạn (admin): ô "Dán nhanh" dùng parseText / csvRows / rowsToItems / convert;
   - công cụ nội bộ scripts/import-content.js (Node): đọc file .docx / .xlsx / .csv / .txt anh gửi rồi in JSON để đưa vào dữ liệu.
   Quy ước văn bản và quy trình: docs/05-quy-trinh-nhap-tai-lieu.md */
(function (root) {
  /* Đọc file .docx / .xlsx (zip) bằng DecompressionStream của trình duyệt, không cần thư viện */
  async function unzip(buf) {
    const dv = new DataView(buf), u8 = new Uint8Array(buf), out = {};
    let e = u8.length - 22; while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) throw new Error('Không phải file zip');
    let p = dv.getUint32(e + 16, true); const n = dv.getUint16(e + 10, true);
    for (let i = 0; i < n; i++) {
      const method = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), off = dv.getUint32(p + 42, true);
      const name = new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nl)); p += 46 + nl + xl + cl;
      out[name] = async () => {
        const ln = dv.getUint16(off + 26, true), lx = dv.getUint16(off + 28, true), data = u8.subarray(off + 30 + ln + lx, off + 30 + ln + lx + csize);
        if (method === 0) return new TextDecoder().decode(data);
        const ds = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
        return await new Response(ds).text();
      };
    }
    return out;
  }
  const xmlText = (s) => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#x([0-9a-f]+);/gi, (m, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (m, d) => String.fromCodePoint(+d)).replace(/&amp;/g, '&');
  async function docxText(buf) {
    const z = await unzip(buf); if (!z['word/document.xml']) throw new Error('Không đọc được nội dung Word');
    const x = await z['word/document.xml'](), lines = []; let qn = 0, on = 0, inQ = false;
    /* Word đánh số tự động: số câu và chữ A/B/C không nằm trong chữ. Đọc numbering.xml + styles.xml để biết danh sách là số (câu) hay chữ cái/gạch đầu dòng (phương án) */
    const fmt = {}, stl = {};
    try {
      const nx = z['word/numbering.xml'] ? await z['word/numbering.xml']() : '', abs = {};
      (nx.match(/<w:abstractNum [\s\S]*?<\/w:abstractNum>/g) || []).forEach((a) => { const id = (a.match(/w:abstractNumId="(\d+)"/) || [])[1]; abs[id] = {}; (a.match(/<w:lvl [\s\S]*?<\/w:lvl>/g) || []).forEach((l) => { abs[id][(l.match(/w:ilvl="(\d+)"/) || [])[1]] = (l.match(/<w:numFmt w:val="(\w+)"/) || [])[1]; }); });
      (nx.match(/<w:num w:numId="\d+"[\s\S]*?<\/w:num>/g) || []).forEach((n) => { fmt[(n.match(/w:numId="(\d+)"/) || [])[1]] = abs[(n.match(/w:abstractNumId w:val="(\d+)"/) || [])[1]] || {}; });
      const sx = z['word/styles.xml'] ? await z['word/styles.xml']() : '';
      (sx.match(/<w:style [\s\S]*?<\/w:style>/g) || []).forEach((st) => { const id = (st.match(/w:styleId="([^"]+)"/) || [])[1], ni = (st.match(/<w:numId w:val="(\d+)"/) || [])[1]; if (id && ni) stl[id] = { n: ni, l: (st.match(/<w:ilvl w:val="(\d+)"/) || [])[1] || '0' }; });
    } catch (e) { /* không có thì đoán theo cấp */ }
    const body = x.replace(/<w:tbl>[\s\S]*?<\/w:tbl>/g, (tb) => '<w:p></w:p>' + tb + '<w:p></w:p>');
    body.split(/<\/w:p>/).forEach((para) => {
      let t = xmlText(para.replace(/<w:tab\/>/g, '\t').replace(/<w:br\/>/g, '\n').replace(/<w:pPr>[\s\S]*?<\/w:pPr>/, (m) => m.replace(/<w:t[ >][\s\S]*?<\/w:t>/g, ''))).trim();
      if (!t) { lines.push(''); return; }
      const sid = (para.match(/<w:pStyle w:val="([^"]+)"/) || [])[1], num = (para.match(/<w:numId w:val="(\d+)"/) || [])[1] || (stl[sid] || {}).n;
      if (num && num !== '0' && !/^\s*(\d+[.)]|[A-Ha-h][.)])\s/.test(t)) {
        const lv = (para.match(/<w:ilvl w:val="(\d)"/) || [])[1] || (stl[sid] || {}).l || '0', f = (fmt[num] || {})[lv] || (lv === '0' ? 'decimal' : 'upperLetter');
        if (f === 'decimal' || (f !== 'bullet' && !/letter/i.test(f) && lv === '0')) { qn++; on = 0; inQ = true; t = qn + '. ' + t; }
        else if (inQ) t = 'ABCDEFGH'[on++] + '. ' + t;
      } else if (/^\s*\d+[.)]\s/.test(t)) { on = 0; inQ = true; }
      lines.push(t);
    });
    return lines.join('\n');
  }
  async function xlsxRows(buf) {
    const z = await unzip(buf), ss = z['xl/sharedStrings.xml'] ? (await z['xl/sharedStrings.xml']()).split(/<\/si>/).map((s) => xmlText(s.replace(/<rPh[\s\S]*?<\/rPh>/g, ''))) : [];
    const sheet = Object.keys(z).filter((k) => /^xl\/worksheets\/sheet\d+\.xml$/.test(k)).sort()[0]; if (!sheet) throw new Error('Không thấy trang tính');
    const x = await z[sheet](), rows = [];
    x.split(/<\/row>/).forEach((rw) => {
      const row = []; (rw.match(/<c [^>]*?(\/>|>[\s\S]*?<\/c>)/g) || []).forEach((c) => {
        const ref = (c.match(/ r="([A-Z]+)\d+"/) || [])[1] || ''; const col = ref.split('').reduce((t, ch) => t * 26 + ch.charCodeAt(0) - 64, 0) - 1;
        const v = (c.match(/<v>([\s\S]*?)<\/v>/) || [])[1], is = (c.match(/<is>([\s\S]*?)<\/is>/) || [])[1];
        row[col] = / t="s"/.test(c) ? ss[+v] || '' : is ? xmlText(is) : / t="b"/.test(c) ? (v === '1' ? 'TRUE' : 'FALSE') : v != null ? xmlText(v) : '';
      });
      if (row.length) rows.push([...row].map((x2) => (x2 == null ? '' : String(x2))));
    });
    return rows;
  }
  const csvRows = (t) => { const rows = []; let row = [], cur = '', q = false; const sep = (t.split('\n')[0].match(/\t/g) || []).length > (t.split('\n')[0].match(/;/g) || []).length ? '\t' : (t.split('\n')[0].match(/;/g) || []).length > (t.split('\n')[0].match(/,/g) || []).length ? ';' : ','; for (let i = 0; i < t.length; i++) { const ch = t[i]; if (q) { if (ch === '"' && t[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') q = false; else cur += ch; } else if (ch === '"') q = true; else if (ch === sep) { row.push(cur); cur = ''; } else if (ch === '\n') { row.push(cur.replace(/\r$/, '')); rows.push(row); row = []; cur = ''; } else cur += ch; } if (cur || row.length) { row.push(cur); rows.push(row); } return rows.filter((r) => r.some((x) => String(x).trim())); };
  /* Văn bản kiểu handout → danh sách câu trung lập {t, p, s, opts, a, ex, acc, audio} */
  function parseText(t) {
    const out = []; let q = null, gap = false;
    const hasNum = /^\s*(?:câu\s*)?\d+\s*[.):]\s*\S/im.test(t);
    const push = () => { if (q && (q.p || q.opts.length || q.acc.length)) out.push(q); q = null; };
    const fresh = (p) => ({ p, s: '', opts: [], a: -1, ex: '', acc: [], audio: '', para: '' });
    t.replace(/\r/g, '').split('\n').forEach((raw) => {
      const l = raw.trim();
      if (!l) { gap = true; return; }
      let m;
      if ((m = l.match(/^(?:câu\s*)?(\d+)\s*[.):]\s*(.*)$/i))) { push(); q = fresh(m[2].trim()); gap = false; return; }
      /* Chữ trước câu 1 (tiêu đề handout) thì bỏ qua */
      if (!q) { if (hasNum) return; q = fresh(''); }
      const g0 = gap; gap = false;
      if ((m = l.match(/^([A-Ha-h])\s*[.)]\s*(.*)$/)) && (q.opts.length === 'ABCDEFGH'.indexOf(m[1].toUpperCase()))) { let o = m[2].trim(); if (/\*\s*$/.test(o) || /^\*/.test(o) || /\(đúng\)|✓|✔/i.test(o)) { q.a = q.opts.length; o = o.replace(/^\*|\*\s*$|\(đúng\)|[✓✔]/gi, '').trim(); } q.opts.push(o); return; }
      if ((m = l.match(/^(?:đáp án|answer|key)\s*[:：]\s*(.*)$/i))) { const v = m[1].trim(); if (/^[A-Ha-h]$/.test(v) && q.opts.length) q.a = 'ABCDEFGH'.indexOf(v.toUpperCase()); else q.acc = v.split(/\s*[|/]\s*/).filter(Boolean); return; }
      if ((m = l.match(/^(?:giải thích|explanation|ex)\s*[:：]\s*(.*)$/i))) { q.ex = m[1].trim(); return; }
      if ((m = l.match(/^(?:lời đọc|audio|script|transcript)\s*[:：]\s*(.*)$/i))) { q.audio = m[1].trim(); return; }
      /* Đoạn liên quan của câu Đọc: "Đoạn: 2", "Đoạn: 2, 3", "Đoạn: cả bài" */
      if ((m = l.match(/^(?:đoạn|đoạn liên quan|paragraph|para)\s*[:：]\s*(.*)$/i))) { q.para = paraVal(m[1]); return; }
      if ((m = l.match(/^(?:câu|sentence)\s*[:：]\s*(.*)$/i))) { q.s = m[1].trim(); return; }
      /* Dòng lạ sau một dòng trống, khi câu đã có phương án (bảng, ghi chú cuối trang): bỏ qua, không dính vào phương án */
      if (g0 && (q.opts.length || q.acc.length)) { gap = true; return; }
      if (q.ex) q.ex += ' ' + l; else if (q.opts.length) q.opts[q.opts.length - 1] += ' ' + l; else q.p = (q.p ? q.p + ' ' : '') + l;
    });
    push();
    return out.map((x) => Object.assign(x, { t: x.opts.length === 2 && /^(đúng|true|t)$/i.test(x.opts[0]) && /^(sai|false|f)$/i.test(x.opts[1]) ? 'tf' : x.opts.length ? 'mc' : 'type' }));
  }
  /* "2" → 2, "2, 3" → [2, 3], "cả bài" / "0" → 0, không hiểu → '' */
  const paraVal = (v) => { v = String(v || '').trim(); if (/^(cả bài|ca bai|toàn bài|whole|all|0)$/i.test(v)) return 0; const a = (v.match(/\d+/g) || []).map(Number).filter((x) => x > 0); return a.length > 1 ? a : a.length ? a[0] : ''; };
  const NORM = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, ' ').trim();
  /* Tên Question template trong cột "Question template" (mã theo đặc tả hoặc tên tiếng Việt) → kind của app */
  const TPL = { multiple_choice: 'mc', trac_nghiem: 'mc', mcq: 'mc', multi_select: 'ms', chon_nhieu_dap_an: 'ms', chon_nhieu: 'ms', true_false: 'tf', dung_sai: 'tf', dung_hay_sai: 'tf',
    fill_blank: 'fill', dien_vao_cho_trong: 'fill', dien_tu: 'fill', go_dap_an: 'type', matching: 'match', noi_cap: 'match', reorder: 'order', sap_xep_cau: 'order', sap_xep: 'order',
    open_ended: 'open', tu_luan_ngan: 'open', tu_luan: 'open', passage: 'passage', bai_doc_nghe: 'passage', bai_doc: 'passage', bai_nghe: 'passage', dropdown: 'dd', chon_tu_tha_xuong: 'dd',
    hot_text: 'hot', cham_chon_tu: 'hot', categorize: 'cat', phan_loai: 'cat', audio_response: 'ar', doc_to: 'ar', true_false_not_given: 'tn', yes_no_not_given: 'tn', dung_sai_khong_co: 'tn', dung_sai_khong_co_thong_tin: 'tn', list_matching: 'lm', ghep_voi_danh_sach: 'lm', table_completion: 'tb', dien_bang: 'tb', dien_bang_so_do_ghi_chu: 'tb', sentence_ordering: 'seq', sap_xep_doan_van: 'seq', multi_writing: 'mw', viet_nhieu_o: 'mw', describe_picture: 'pic', ta_tranh: 'pic', read_aloud: 'rd', doc_doan_van: 'rd', flashcard: 'card', the_tu: 'card' };
  const tplOf = (v) => { const k = NORM(v).replace(/ /g, '_'); return TPL[k] || (/dung sai|true false/.test(NORM(v)) ? 'tf' : /go|type/.test(NORM(v)) ? 'type' : /dien|fill/.test(NORM(v)) ? 'fill' : ''); };
  const bar = (v) => String(v || '').split('|').map((x) => x.trim()).filter(Boolean);
  const sec = (it, i, d) => { const n = (it.secs || [])[i]; return n >= 0 ? n : d; };
  const semi = (v) => String(v || '').split(';').map((x) => x.trim());
  /* Bảng (Excel / CSV / Google Sheet). Dòng đầu là tên cột. Mẫu đầy đủ: TEMPLATE_CSV (nút "Tải file mẫu" trong trình soạn) */
  function rowsToItems(rows) {
    if (!rows.length) return [];
    const hd = rows[0].map(NORM), col = (...names) => hd.findIndex((h) => names.includes(h));
    const c = { t: col('question template', 'template', 'dang', 'loai', 'type', 'dang bai', 'question type'), id: col('ma', 'id', 'ma cau'), par: col('bai me', 'parent', 'parent id', 'ma bai me'), p: col('cau hoi', 'de', 'question', 'cau hoi de bai', 'yeu cau', 'de bai'), s: col('cau', 'cau cho san', 'cau vi du', 'sentence', 'cau doan chu', 'doan chu', 'cau hoac doan chu'), a: col('dap an', 'answer', 'dap an dung'), acc: col('cach viet khac', 'dap an phu', 'accepted answers'), dist: col('tu gay nhieu', 'distractors'), ex: col('giai thich', 'explanation'), au: col('loi doc', 'audio', 'script'), pa: col('doan', 'doan lien quan', 'paragraph', 'para'), w: col('tu', 'tu vung', 'word'), m: col('nghia', 'meaning') };
    const oc = 'abcdefghijkl'.split('').map((k) => hd.indexOf(k)).filter((i) => i >= 0);
    if (c.p < 0 && c.w < 0 && c.s < 0) return null;
    const out = rows.slice(1).map((r) => {
      const g = (i) => (i >= 0 ? String(r[i] == null ? '' : r[i]).trim() : '');
      const t0 = tplOf(g(c.t));
      if ((c.w >= 0 && c.p < 0 && !t0) || t0 === 'card') return { t: 'card', w: g(c.w) || g(c.p), m: g(c.m) || g(c.a), s: g(c.s) };
      const opts = oc.map((i) => g(i)).filter((x) => x), av = g(c.a);
      const t = t0 || (!opts.length && av ? 'type' : 'mc');
      const base = { t, id: g(c.id), parent: g(c.par), p: g(c.p), s: g(c.s), opts: [], a: -1, acc: [], ex: g(c.ex), audio: g(c.au), para: paraVal(g(c.pa)) };
      const letter = (x) => (opts.some((o) => o.trim() === x) ? opts.findIndex((o) => o.trim() === x) : /^[A-La-l]$/.test(x) ? 'ABCDEFGHIJKL'.indexOf(x.toUpperCase()) : opts.findIndex((o) => NORM(o) === NORM(x)));
      if (t === 'mc') return Object.assign(base, { opts, a: letter(av) });
      if (t === 'ms') return Object.assign(base, { opts, a: av.split(/[,;\s]+/).filter(Boolean).map(letter).filter((x) => x >= 0) });
      if (t === 'tf') return Object.assign(base, { opts: ['Đúng', 'Sai'], a: /^(s|sai|f|false|b|0)$/i.test(av) ? 1 : /^(đ|d|đúng|dung|t|true|a|1)$/i.test(av) ? 0 : -1, s: base.s || base.p, p: base.s ? base.p : 'Đúng hay sai?' });
      if (t === 'type') return Object.assign(base, { acc: bar(av).concat(bar(g(c.acc))) });
      if (t === 'fill') { const A0 = semi(av), C0 = semi(g(c.acc)), D0 = semi(g(c.dist)); return Object.assign(base, { blanks: A0.map((x, i) => [x, bar(C0[i]), bar(D0[i])]) }); }
      if (t === 'dd') { const A0 = semi(av), D0 = semi(g(c.dist)); return Object.assign(base, { blanks: A0.map((x, i) => [x, bar(D0[i])]) }); }
      if (t === 'open') return Object.assign(base, { a: av, acc: bar(g(c.acc)) });
      if (t === 'match') return Object.assign(base, { pairs: opts.map((o) => o.split(/\s*(?:=|→|->|\t)\s*/)).filter((x) => x.length >= 2).map((x) => [x[0].trim(), x.slice(1).join(' = ').trim()]) });
      if (t === 'order') return Object.assign(base, { a: av, dist: bar(g(c.dist)) });
      /* Dạng thêm theo OLMS. Ghép danh sách: A, B, C là danh sách, mỗi dòng ở cột Câu là một câu, đáp án "B; A; C". Điền bảng: mỗi dòng một hàng, ô cách nhau bằng |, dòng bắt đầu bằng # là tên cột, cột A ghi bảng / sơ đồ / ghi chú */
      const lines = base.s.split('\n').map((x) => x.trim()).filter(Boolean);
      if (t === 'tn') return Object.assign(base, { a: av, set: /^(y|yes|n|no|có|không)$/i.test(av) || /yes/i.test(g(c.t)) ? 'yn' : 'tf' });
      if (t === 'lm') { const L = av.split(/[;,\s]+/).filter(Boolean).map(letter); return Object.assign(base, { list: opts, items: lines.map((x, i) => [x, L[i] == null ? -1 : L[i]]), reuse: ((K) => new Set(K).size !== K.length)(L.filter((x) => x >= 0)) }); }
      if (t === 'tb') { const A0 = semi(av), C0 = semi(g(c.acc)), D0 = semi(g(c.dist)), cells = (x) => x.split('|').map((y) => y.trim()), k = NORM(opts[0]); return Object.assign(base, { look: /so do|flow/.test(k) ? 'flow' : /ghi chu|note|tom tat/.test(k) ? 'note' : 'table', head: lines[0] && lines[0][0] === '#' ? cells(lines[0].slice(1)) : [], rows: lines.filter((x) => x[0] !== '#').map(cells), blanks: A0.map((x, i) => [x, bar(C0[i]), bar(D0[i])]) }); }
      if (t === 'seq') return Object.assign(base, { items: av.split(/\s+\/\s+|\n/).map((x) => x.trim()).filter(Boolean) });
      if (t === 'mw') return Object.assign(base, { boxes: opts.map((o) => { const m = o.split('|').map((x) => x.trim()); return [m[0] || '', m[1] || '', +m[2] || 0, +m[3] || 0, m.slice(4).join(' | ')]; }) });
      if (t === 'pic') return Object.assign(base, { pics: opts, sample: av, secs: bar(g(c.acc)).map(Number) });
      if (t === 'rd') return Object.assign(base, { secs: bar(g(c.acc)).map(Number) }); /* cột Cách viết khác: giờ chuẩn bị | giờ nói, tính bằng giây */
      if (t === 'hot') return base;
      if (t === 'cat') return Object.assign(base, { groups: opts.map((o) => { const m = o.match(/^([^:：]+)[:：]\s*(.*)$/); return m ? [m[1].trim(), bar(m[2])] : [o, []]; }) });
      if (t === 'ar') return Object.assign(base, { s: base.s || base.p, p: base.s ? base.p : 'Đọc to câu sau' });
      if (t === 'passage') return Object.assign(base, { text: base.s ? base.s.split(/\n\s*\n|\n/).map((x) => x.trim()).filter(Boolean) : [], qs: [] });
      return base;
    }).filter((x) => x.p || x.w || x.s || (x.opts && x.opts.length) || x.audio);
    /* Câu con có "Bài mẹ" = mã của một dòng PASSAGE thì gắn vào bài đó (quan hệ parent_id theo đặc tả) */
    const byId = {}; out.forEach((x) => { if (x.t === 'passage' && x.id) byId[x.id] = x; });
    return out.filter((x) => { if (x.parent && byId[x.parent] && x !== byId[x.parent]) { byId[x.parent].qs.push(x); return false; } return true; });
  }
  const hasPara = (it) => it.para !== '' && it.para != null;
  /* Câu trung lập → dữ liệu đúng chỗ đang nhập (para: đoạn liên quan của câu Đọc, chỉ ghi khi tài liệu có) */
  const QT = () => (typeof window !== 'undefined' && window.App && window.App.qt) || (typeof require === 'function' ? (() => { try { return require('../js/qt.js'); } catch (e) { return null; } })() : null);
  function convert(it, imp) {
    const a = typeof it.a === 'number' ? (it.a >= 0 ? it.a : -1) : it.a;
    if (imp === 'page' || imp === 'sub') {
      const q = QT(), mig = (o) => { if (hasPara(it)) o.para = it.para; if (it.ex) o.ex = it.ex; if (it.audio && o.kind !== 'passage') o.audio = it.audio; return q ? q.migrate(o) : o; };
      if (it.t === 'card') return { kind: 'cards', instr: 'Bấm vào thẻ để xem nghĩa.', items: [[it.w, it.m, it.s]] };
      if (it.t === 'tf') return mig({ kind: 'tf', instr: 'Đúng hay sai?', s: it.s || it.p, p: it.s ? it.p || 'Đúng hay sai?' : 'Đúng hay sai?', a: a === -1 ? null : a === 0 || a === true });
      if (it.t === 'type') return mig({ kind: 'type', instr: 'Gõ đáp án.', p: it.p, s: it.s, acc: it.acc.length ? it.acc : [''], a: it.acc[0] || '' });
      if (it.t === 'ms') return mig({ kind: 'ms', instr: 'Chọn tất cả đáp án đúng.', p: it.p, s: it.s || undefined, opts: it.opts, a: Array.isArray(a) ? a : [] });
      if (it.t === 'fill') return mig({ kind: 'fill', instr: 'Điền vào chỗ trống.', p: it.p || 'Hoàn thành câu', s: it.s, blanks: it.blanks || [] });
      if (it.t === 'dd') return mig({ kind: 'dd', instr: 'Chọn từ đúng cho mỗi ô.', p: it.p || 'Hoàn thành câu', s: it.s, blanks: it.blanks || [] });
      if (it.t === 'open') return mig({ kind: 'open', instr: 'Gõ câu trả lời.', p: it.p, s: it.s || undefined, a: it.a || '', acc: it.acc || [] });
      if (it.t === 'match') { const P = it.pairs || [], q = QT(); return mig({ kind: 'match', p: it.p || 'Nối cặp', pairs: P, ro: q ? q.mix(P.length, JSON.stringify(P)) : P.map((x, i) => i) }); }
      if (it.t === 'order') { const ch = String(it.a || '').includes('/') ? String(it.a).split('/').map((x) => x.trim()).filter(Boolean) : String(it.a || '').split(/\s+/).filter(Boolean); return mig({ kind: 'order', instr: 'Bấm các ô chữ theo đúng thứ tự để tạo câu.', p: it.p || 'Sắp xếp thành câu đúng', items: ch, dist: it.dist || [] }); }
      if (it.t === 'tn') return mig({ kind: 'tn', p: it.p || 'Mệnh đề này đúng, sai hay không có thông tin?', s: it.s, set: it.set, a: it.a });
      if (it.t === 'lm') return mig(Object.assign({ kind: 'lm', p: it.p || 'Ghép mỗi câu với một mục', list: it.list, items: it.items }, it.reuse ? { reuse: true } : {}));
      if (it.t === 'tb') return mig({ kind: 'tb', p: it.p || 'Hoàn thành bảng', look: it.look, title: '', head: it.head, rows: it.rows, blanks: it.blanks });
      if (it.t === 'seq') return mig({ kind: 'seq', p: it.p || 'Sắp xếp các câu thành đoạn văn hợp lý', first: it.s || '', items: it.items });
      if (it.t === 'mw') return mig({ kind: 'mw', p: it.p || 'Viết câu trả lời vào từng ô', sit: it.s || '', boxes: it.boxes, checks: ['Trả lời đúng câu hỏi', 'Đủ số từ yêu cầu'] });
      if (it.t === 'pic') return mig({ kind: 'pic', p: it.p || 'Tả bức tranh', pics: it.pics, q: it.s || 'Describe this picture.', prep: sec(it, 0, 0), lim: sec(it, 1, 45), checks: ['Có câu tổng quan mở đầu', 'Nói đủ thời gian'], sample: it.sample || '' });
      if (it.t === 'rd') return mig({ kind: 'rd', p: it.p || 'Đọc to đoạn văn', s: it.s, prep: sec(it, 0, 45), lim: sec(it, 1, 45), checks: ['Đọc rõ âm cuối', 'Ngắt nghỉ đúng dấu câu'] });
      if (it.t === 'hot') return mig({ kind: 'hot', p: it.p || 'Chạm vào từ đúng yêu cầu', s: it.s });
      if (it.t === 'cat') return mig({ kind: 'cat', p: it.p || 'Xếp mỗi thẻ vào đúng nhóm', groups: it.groups || [] });
      if (it.t === 'ar') return mig({ kind: 'ar', p: it.p || 'Đọc to câu sau', s: it.s });
      if (it.t === 'passage') return mig({ kind: 'passage', p: it.p || (it.audio && !(it.text || []).length ? 'Nghe rồi trả lời các câu hỏi' : 'Đọc bài rồi trả lời các câu hỏi'), text: it.text || [], audio: it.audio || undefined, qs: (it.qs || []).map((c) => convert(c, 'sub')) });
      const o = { kind: 'mc', instr: 'Chọn đáp án đúng.', p: it.p, opts: it.opts, a }; if (it.s) o.s = it.s; return mig(o);
    }
    if (imp === 'pq') { const o = { p: it.p, opts: it.opts, a, ex: it.ex }; if (hasPara(it)) o.para = it.para; return o; }
    if (imp === 'pql') return { audio: it.audio, p: it.p, opts: it.opts, a, ex: it.ex };
    if (imp === 'p1') return [it.audio, it.p, it.opts, a, it.ex];
    if (imp === 'a2item') return { audio: it.audio, q: it.p, opts: it.opts, a, ex: it.ex };
    return hasPara(it) ? [it.p, it.opts, a, it.ex, it.para] : [it.p, it.opts, a, it.ex];
  }
  /* File mẫu để nhập hàng loạt (Excel / Google Sheet / CSV): mỗi dòng một câu, các Question template (trừ IMAGE_LABEL) */
  const TEMPLATE_ROWS = [
    ['Mã', 'Bài mẹ', 'Question template', 'Câu hỏi', 'Câu / đoạn chữ', 'A', 'B', 'C', 'D', 'Đáp án', 'Cách viết khác', 'Từ gây nhiễu', 'Giải thích', 'Lời đọc', 'Đoạn'],
    ['', '', 'MULTIPLE_CHOICE', 'Chọn nghĩa của từ "Apple"', '', 'Quả táo', 'Quả cam', 'Quả chuối', '', 'A', '', '', 'Apple = quả táo.', '', ''],
    ['', '', 'MULTI_SELECT', 'Từ nào là động từ?', '', 'run', 'table', 'eat', 'happy', 'A, C', '', '', 'run (chạy), eat (ăn) là động từ.', '', ''],
    ['', '', 'TRUE_FALSE', 'Đúng hay sai?', 'The sun rises in the west.', '', '', '', '', 'False', '', '', 'Mặt trời mọc ở hướng đông (east).', '', ''],
    ['', '', 'FILL_BLANK', 'Hoàn thành câu', 'She {{1}} to school every day.', '', '', '', '', 'goes', 'Goes', 'go | going | went', 'Chủ ngữ She, hiện tại đơn → goes.', '', ''],
    ['', '', 'MATCHING', 'Nối từ với nghĩa', '', 'Book = Quyển sách', 'Pen = Cây bút', 'Bag = Cái cặp', 'Desk = Cái bàn', '', '', '', 'Đồ dùng học tập.', '', ''],
    ['', '', 'REORDER', 'Sắp xếp thành câu đúng', '', '', '', '', '', 'I / like / coffee', '', 'am', 'Chủ ngữ + động từ + tân ngữ.', '', ''],
    ['', '', 'OPEN_ENDED', 'Dịch sang tiếng Anh: "Tôi đang học bài"', '', '', '', '', '', 'I am studying', "I'm studying | I am learning", '', 'Hiện tại tiếp diễn: am + V-ing.', '', ''],
    ['', '', 'DROPDOWN', 'Chọn từ đúng', 'He has lived here {{1}} 2020.', '', '', '', '', 'since', '', 'for | in', 'since + mốc thời gian.', '', ''],
    ['', '', 'HOT_TEXT', 'Chạm vào từ sai ngữ pháp', 'They [[was]] very happy yesterday.', '', '', '', '', '', '', '', 'They đi với were.', '', ''],
    ['', '', 'CATEGORIZE', 'Xếp từ vào đúng nhóm', '', 'Danh từ: cat | table', 'Động từ: run | eat', '', '', '', '', '', 'Danh từ chỉ vật, động từ chỉ hành động.', '', ''],
    ['', '', 'AUDIO_RESPONSE', 'Đọc to câu sau', 'How are you today?', '', '', '', '', '', '', '', '', '', ''],
    ['', '', 'TRUE_FALSE_NOT_GIVEN', 'Mệnh đề này đúng, sai hay không có thông tin?', 'The library opens on Sundays.', '', '', '', '', 'Not Given', '', '', 'Bài không nói tới Chủ nhật.', '', ''],
    ['', '', 'LIST_MATCHING', 'Ghép mỗi người với việc họ thích', 'Lan\nMinh', 'reading at home', 'playing sport', 'cooking', '', 'B; A', '', '', 'Lan chơi cầu lông, Minh đọc truyện.', '', ''],
    ['', '', 'TABLE_COMPLETION', 'Hoàn thành bảng', '# Day | Time\nMonday | {{1}}\n{{2}} | 9 a.m.', 'bảng', '', '', '', '8 a.m.; Tuesday', 'eight a.m.', '', 'Thứ Hai 8 giờ, thứ Ba 9 giờ.', '', ''],
    ['', '', 'SENTENCE_ORDERING', 'Sắp xếp các câu thành đoạn văn', 'Nam got up late today.', '', '', '', '', 'So he missed the bus. / Then he called a taxi. / In the end, he got to work on time.', '', '', 'So, Then, In the end cho biết thứ tự.', '', ''],
    ['', '', 'MULTI_WRITING', 'Trả lời nhóm chat', 'You are a new member of a book club.', 'Anna | What do you like to read? | 30 | 40 | I like reading short stories because they are easy to finish.', '', '', '', '', '', '', '', '', ''],
    ['', '', 'DESCRIBE_PICTURE', 'Tả bức tranh', 'Describe this picture.', 'office', '', '', '', 'In this picture, a woman is talking on the phone at her desk.', '45 | 30', '', '', '', ''],
    ['', '', 'READ_ALOUD', 'Đọc to đoạn văn', 'Welcome to the City Museum. The tour will begin in ten minutes.', '', '', '', '', '', '', '', '', '', ''],
    ['bai1', '', 'PASSAGE', 'Đọc bài rồi trả lời các câu hỏi', 'Lan lives in Hanoi. She works in a bank.\nEvery morning she takes the bus to work.', '', '', '', '', '', '', '', '', '', ''],
    ['', 'bai1', 'MULTIPLE_CHOICE', 'Where does Lan work?', '', 'In a school', 'In a bank', 'In a hospital', '', 'B', '', '', '"She works in a bank."', '', '1'],
    ['', 'bai1', 'TRUE_FALSE', 'Lan drives to work.', '', '', '', '', '', 'False', '', '', '"she takes the bus to work".', '', '2']
  ];
  const csvCell = (v) => (/[",\n]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v));
  const TEMPLATE_CSV = TEMPLATE_ROWS.map((r) => r.map((x) => csvCell(String(x).replace(/\\n/g, '\n'))).join(',')).join('\r\n');
  const api = { paraVal, unzip, xmlText, docxText, xlsxRows, csvRows, parseText, rowsToItems, convert, NORM, TEMPLATE_ROWS, TEMPLATE_CSV, tplOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.ITTS_PARSE = api;
})(typeof window !== 'undefined' ? window : globalThis);
