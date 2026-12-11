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
        row[col] = / t="s"/.test(c) ? ss[+v] || '' : is ? xmlText(is) : v != null ? xmlText(v) : '';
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
  function rowsToItems(rows) {
    if (!rows.length) return [];
    const hd = rows[0].map(NORM), col = (...names) => hd.findIndex((h) => names.includes(h));
    const c = { t: col('dang', 'loai', 'type'), p: col('cau hoi', 'de', 'question', 'cau hoi de bai', 'yeu cau'), s: col('cau', 'cau cho san', 'cau vi du', 'sentence'), a: col('dap an', 'answer', 'dap an dung'), ex: col('giai thich', 'explanation'), au: col('loi doc', 'audio', 'script'), pa: col('doan', 'doan lien quan', 'paragraph', 'para'), w: col('tu', 'tu vung', 'word'), m: col('nghia', 'meaning') };
    const oc = ['a', 'b', 'c', 'd', 'e', 'f'].map((k) => hd.indexOf(k)).filter((i) => i >= 0);
    if (c.p < 0 && c.w < 0) return null;
    return rows.slice(1).map((r) => {
      const g = (i) => (i >= 0 ? String(r[i] || '').trim() : '');
      if (c.w >= 0 && c.p < 0) return { t: 'card', w: g(c.w), m: g(c.m), s: g(c.s) };
      const opts = oc.map((i) => g(i)).filter((x) => x), av = g(c.a), t0 = NORM(g(c.t));
      const t = /dung sai|true false/.test(t0) ? 'tf' : /go|dien|type|fill/.test(t0) || (!opts.length && av) ? 'type' : 'mc';
      return { t, p: g(c.p), s: g(c.s), opts: t === 'tf' ? ['Đúng', 'Sai'] : opts, a: t === 'tf' ? (/^(s|sai|f|false|b)$/i.test(av) ? 1 : 0) : /^[A-Fa-f]$/.test(av) ? 'ABCDEF'.indexOf(av.toUpperCase()) : opts.findIndex((o) => NORM(o) === NORM(av)), acc: t === 'type' ? av.split(/\s*[|/]\s*/).filter(Boolean) : [], ex: g(c.ex), audio: g(c.au), para: paraVal(g(c.pa)) };
    }).filter((x) => x.p || x.w || x.opts.length);
  }
  const hasPara = (it) => it.para !== '' && it.para != null;
  /* Câu trung lập → dữ liệu đúng chỗ đang nhập (para: đoạn liên quan của câu Đọc, chỉ ghi khi tài liệu có) */
  function convert(it, imp) {
    const a = it.a >= 0 ? it.a : -1;
    if (imp === 'page') {
      if (it.t === 'card') return { kind: 'cards', instr: 'Bấm vào thẻ để xem nghĩa.', items: [[it.w, it.m, it.s]] };
      if (it.t === 'tf') return { kind: 'mc', type: 'Đúng hay sai', instr: 'Đúng hay sai?', s: it.s || it.p, p: 'Đúng hay sai?', opts: ['Đúng', 'Sai'], a, ex: it.ex };
      if (it.t === 'type') return { kind: 'type', instr: 'Gõ đáp án.', p: it.p, s: it.s, acc: it.acc.length ? it.acc : [''], a: it.acc[0] || '', ex: it.ex };
      const o = { kind: 'mc', instr: 'Chọn đáp án đúng.', p: it.p, opts: it.opts, a, ex: it.ex }; if (it.s) o.s = it.s; if (it.audio) o.audio = it.audio; if (hasPara(it)) o.para = it.para; return o;
    }
    if (imp === 'pq') { const o = { p: it.p, opts: it.opts, a, ex: it.ex }; if (hasPara(it)) o.para = it.para; return o; }
    if (imp === 'pql') return { audio: it.audio, p: it.p, opts: it.opts, a, ex: it.ex };
    if (imp === 'p1') return [it.audio, it.p, it.opts, a, it.ex];
    if (imp === 'a2item') return { audio: it.audio, q: it.p, opts: it.opts, a, ex: it.ex };
    return hasPara(it) ? [it.p, it.opts, a, it.ex, it.para] : [it.p, it.opts, a, it.ex];
  }

  const api = { paraVal, unzip, xmlText, docxText, xlsxRows, csvRows, parseText, rowsToItems, convert, NORM };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.ITTS_PARSE = api;
})(typeof window !== 'undefined' ? window : globalThis);
