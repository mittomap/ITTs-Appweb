/* Đề thi thử dạng bộ câu (loại phần 'sets'), dùng cho TOEIC Listening & Reading: mỗi bộ có thể có tranh, bảng, đoạn nghe, bài đọc và 1 đến nhiều câu hỏi.
   Ở đây: build (đánh số câu), ended (tự phát câu kế tiếp), score (quy điểm ước lượng), hinh, lines (tranh, bảng, lời thoại); màn thi: next/man/thi-thu/BoCau.tsx. Dữ liệu: src/js/data/mock-toeic.js.
   Một bộ: { audio: file nghe, tr: lời thoại, pic: tên tranh trong A.art hoặc img: link ảnh, table: { title, rows }, docs: [{ h, text: [đoạn] }], qs: [[câu, phương án, đáp án, giải thích, 1 = giữ thứ tự]] }.
   Phần có fixed: phương án A, B, C, D chỉ đọc trong đoạn nghe, trên đề không in chữ (Part 1, Part 2); nộp bài rồi mới hiện chữ lấy từ lời thoại. */
(function (A) {
  const { esc, icon } = A, X = (k, v) => A.uiTx(k, v);
  const url = (P, s) => s.audio || s.tr || '';
  /* "Man: Where ...? Woman: A. In the ... B. ..." thành chữ của từng phương án */
  const said = (tr, n) => { const m = String(tr || '').split(/(?:^|\s)[A-D]\.\s/).slice(1); return m.length === n ? m.map((x) => x.replace(/\s+(Man|Woman)( 2)?:\s*$/, '').trim()) : null; };
  const lines = (tr) => esc(tr).replace(/\s*(Man 2|Man|Woman 2|Woman): /g, '\n<b>$1:</b> ').replace(/ ([A-D])\. /g, '\n$1. ').trim();
  const qn = (s) => { const L = s.items; return L.length > 1 ? L[0].n + '–' + L[L.length - 1].n : String(L[0].n); };

  /* Chia đáp án đúng đều cho A, B, C, D trong một phần: câu được đảo thì đáp án vào chữ đang ít nhất (bằng nhau thì theo chỗ đã đảo), không quá hai câu liền cùng một chữ nếu tránh được */
  function build(P, add, mix, seed) {
    const dem = [], qua = [];
    const can = (m, giu) => {
      const n = m.opts.length; let a = m.a;
      if (!giu && n > 2) {
        const it = Math.min(...m.opts.map((o, k) => dem[k] || 0)), duoc = m.opts.map((o, k) => k).filter((k) => (dem[k] || 0) <= it + 1 && !(qua[0] === k && qua[1] === k));
        if (duoc.length && !duoc.includes(a)) a = duoc[m.a % duoc.length];
        if (a !== m.a) { const o = m.opts.slice(); [o[a], o[m.a]] = [o[m.a], o[a]]; m = Object.assign({}, m, { opts: o, a }); }
      }
      dem[a] = (dem[a] || 0) + 1; qua.unshift(a); return m;
    };
    P._sets = (P.sets || []).map((s, i) => {
      const g = seed + ':' + i, au = url(P, s);
      return Object.assign({}, s, { g, items: (s.qs || []).map((q, j) => {
        const giu = P.fixed || q[4] || /^Look at the graphic/i.test(q[0]) || q[1].every((o) => /^[\d$]/.test(o)), m = can(mix(q[1], q[2], seed + i + '-' + j, giu), giu), full = P.fixed && said(s.tr, q[1].length);
        return add(Object.assign({ kind: 'ch', q: q[0], opts: full || m.opts, a: full ? q[2] : m.a, ex: q[3], g, set: i }, full ? { heard: true, wq: X('tsQ' + (s.pic || s.img ? 1 : 2)) } : {}, s.pic ? { pic: s.pic } : {}, au ? { audio: au } : {}));
      }) });
    });
  }

  const table = (t) => `<div class="table-wrap ts-table max-w-[520px]"><table class="format">${t.title ? `<caption>${esc(t.title)}</caption>` : ''}<thead><tr>${(t.rows[0] || []).map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${t.rows.slice(1).map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const art = (s) => (s.img ? `<div class="pic pic-img"><img src="${esc(s.img)}" alt="" loading="lazy"></div>` : s.pic && A.art[s.pic] ? `<div class="pic ts-pic max-w-full [&>div]:max-w-full">${A.art[s.pic]()}</div>` : '');

  /* Tự phát câu kế tiếp như phòng thi: hết một đoạn thì chờ (5 giây mỗi câu Part 1, 2; 8 giây mỗi câu Part 3, 4), rồi phát đoạn sau, qua phần sau luôn */
  /* au: { off: tắt tự phát, t, left, name, go: đang chờ đoạn nào, paint(): vẽ lại dòng đếm giây } */
  function clear(au) { if (au.t) clearInterval(au.t); au.t = null; au.go = null; }
  /* parts: các phần đã build; g: bộ vừa nghe xong; fire(pi, set): mở phần pi và phát bộ đó */
  function ended(au, parts, g, played, plays, fire) {
    clear(au); if (au.off) return au.paint();
    const all = []; parts.forEach((P, pi) => (P._sets || []).forEach((s) => all.push([pi, s, P]))); const i = all.findIndex((x) => x[1].g === g); if (i < 0) return;
    const nx = all.slice(i + 1).find((x) => url(x[2], x[1]) && (played[x[1].g] || 0) < plays); if (!nx) return au.paint();
    const cur = all[i]; au.left = cur[2].fixed ? Math.max(1, +cur[2].gap || 5) : Math.max(1, +cur[2].gap || 8) * cur[1].items.length;
    au.name = qn(nx[1]); au.go = () => { clear(au); fire(nx[0], nx[1]); };
    au.t = setInterval(() => { au.left--; if (au.left <= 0) return au.go(); au.paint(); }, 1000); au.paint();
  }

  /* Quy điểm ước lượng: bảng "số câu đúng:điểm" trong admin (Chữ trên app), nội suy và làm tròn tới 5. Trả về khoảng vì đề thật quy đổi khác nhau từng đợt */
  function scale(key, ok, all) {
    const T = X(key).split(',').map((x) => x.split(':').map(Number)).filter((x) => x.length === 2 && x.every((n) => !isNaN(n))).sort((a, b) => a[0] - b[0]); if (T.length < 2 || !all) return 5;
    const r = ok / all * 100, i = Math.max(1, T.findIndex((x) => x[0] >= r)), a = T[i - 1], b = T[i] || a;
    return Math.min(495, Math.max(5, Math.round((b[0] === a[0] ? b[1] : a[1] + (b[1] - a[1]) * (r - a[0]) / (b[0] - a[0])) / 5) * 5));
  }
  const rng = (v, d, lo, hi) => [Math.max(lo, v - d), Math.min(hi, v + d)];
  function score(T, get) {
    if (!T.scale) return null;
    const L = get('listening'), R = get('reading'); if (!L || !R) return null;
    const l = scale('tsScaleL', L[0], L[1]), r = scale('tsScaleR', R[0], R[1]), t = l + r, sp = rng(t, 25, 10, 990);
    return { l, r, t, lo: sp[0], hi: sp[1] };
  }
  /* Sổ câu sai: tranh, bảng, bài đọc của bộ chứa câu đó */
  const hinh = (s) => art(s) + (s.table ? table(s.table) : '');
  const context = (s) => hinh(s) + (s.docs ? `<details class="ws-ctx flex-[1_1_100%] border border-line rounded-10 bg-soft"><summary>${icon.book ? icon.book(14) : ''} Xem đoạn văn</summary><div class="ws-ctx-b px-3 pt-0 pb-2.5 text-14 leading-[1.6] whitespace-pre-line max-h-[44vh] overflow-auto [&_p]:mx-0 [&_p]:my-1.5">${s.docs.map((d) => `<b>${esc(d.h)}</b>${(d.text || []).map((p) => `<p>${esc(p).replace(/\(\((\d+)\)\)/g, '(…)')}</p>`).join('')}`).join('')}</div></details>` : '');
  A.mockSets = { context, build, lines, hinh, ended, clear, score };
})(window.App);
