/* Đề thi thử dạng bộ câu (loại phần 'sets'), dùng cho TOEIC Listening & Reading: mỗi bộ có thể có tranh, bảng, đoạn nghe, bài đọc và 1 đến nhiều câu hỏi.
   mock-a2.js gọi vào: build (đánh số câu), html (vẽ phần thi), ended / click (tự phát câu kế tiếp), score (quy điểm ước lượng). Dữ liệu: src/js/data/mock-toeic.js.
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

  const table = (t) => `<div class="table-wrap ts-table"><table class="format">${t.title ? `<caption>${esc(t.title)}</caption>` : ''}<thead><tr>${(t.rows[0] || []).map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${t.rows.slice(1).map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  function docs(s, c) {
    let k = 0; /* ((1)) trong bài: chỗ trống của câu thứ nhất trong bộ (Part 6) */
    const gap = (t) => esc(t).replace(/\(\((\d+)\)\)/g, (m, n) => { const q = s.items[+n - 1]; if (!q) return m; const v = c.sel(q), o = v != null ? q.opts[v] : c.done ? q.opts[q.a] : ''; k++; return `<mark class="a2-gap${v != null ? ' on' : ''}">(${q.n}) ${o ? esc(o) : '______'}</mark>`; });
    return s.docs.map((d) => `<div class="card pad ts-doc">${d.h ? `<b class="ts-doc-h">${esc(d.h)}</b>` : ''}${(d.text || []).map((p) => `<p>${gap(p)}</p>`).join('')}</div>`).join('');
  }
  function audio(s, c) {
    const label = X(s.items.length > 1 ? 'tsNghe2' : 'tsNghe', { cau: qn(s) }), on = c.playing === s.g, used = c.played[s.g] || 0, cut = !on && s.g in c.cut, left = c.plays - used + (cut ? 1 : 0);
    if (c.done) return `<div class="mk-tr-audio"><div class="audio"><button class="play${on ? ' on' : ''}" data-play="${s.g}" aria-label="${on ? 'Dừng' : 'Nghe lại'} ${esc(label)}">${on ? icon.stop() : icon.play()}</button><div class="meta"><b>${esc(label)}</b>${on ? 'Đang phát…' : 'Nghe lại không giới hạn'}</div></div><details class="mk-tr"><summary>Xem lời thoại · ${esc(label)}</summary><div class="transcript ts-tr">${lines(s.tr)}</div></details></div>`;
    return `<div class="audio"><button class="play${on ? ' on' : ''}" data-play="${s.g}" ${left <= 0 || on ? 'disabled' : ''} aria-label="${esc(label)}">${on ? icon.volume ? icon.volume() : icon.headphones() : icon.play()}</button><div class="meta"><b>${esc(label)}</b>${on ? 'Đang phát…' : cut ? X('tsCut') : left > 0 ? X('tsPlay', { n: left }) : X('tsHeard')}</div></div>`;
  }
  function choice(q, c) {
    const v = c.sel(q), show = c.done || !q.heard;
    return `<div class="opts a2-opts${show ? (q.opts.length === 4 ? ' ts-4' : '') : ' ts-abc'}">${q.opts.map((o, k) => { const cl = c.done ? (k === q.a ? 'good' : v === k ? 'bad' : '') : v === k ? 'sel' : ''; return `<button class="opt ${cl}" data-a="${q.n}:${k}" ${c.done ? 'disabled' : `aria-pressed="${v === k}"`}${show ? '' : ` aria-label="Câu ${q.n}, đáp án ${'ABCD'[k]}"`}><span class="key">${'ABCD'[k]}</span>${show ? `<span>${esc(o)}</span>` : ''}</button>`; }).join('')}</div>${c.done ? A.rl.explain(v === q.a, 'ABCD'[q.a], q.ex, v == null) : ''}`;
  }
  const art = (s) => (s.img ? `<div class="pic pic-img"><img src="${esc(s.img)}" alt="" loading="lazy"></div>` : s.pic && A.art[s.pic] ? `<div class="pic ts-pic">${A.art[s.pic]()}</div>` : '');

  /* c: { done, sel(q), qa(q), qh(q, text), played, playing, plays, au } */
  function html(P, c) {
    const L = P._sets, listen = L.some((s) => url(P, s));
    const head = listen && !c.done ? `<div class="card pad ts-auto" id="ts-auto"><label class="ts-sw"><input type="checkbox" data-tsauto ${c.au.off ? '' : 'checked'}> <span>${esc(X('tsAuto'))}</span></label><div class="ts-next" id="ts-next">${next(c.au)}</div></div>` : '';
    return head + L.map((s) => {
      const Q = s.items.map((q) => `<div class="ts-q${q.heard && !c.done ? ' ts-h' : ''}" ${c.qa(q)}>${c.qh(q, q.q)}${choice(q, c)}</div>`).join('');
      const top = (url(P, s) ? audio(s, c) : '') + art(s) + (s.table ? table(s.table) : '');
      if (!s.docs) return s.items.length > 4 ? s.items.map((q) => `<article class="card eq a2-q" ${c.qa(q)}>${c.qh(q, q.q)}${choice(q, c)}</article>`).join('') : `<article class="card eq ts-set" data-set="${s.g}">${top}${Q}</article>`;
      return `<section class="ts-read" data-set="${s.g}"><h3 class="sec-h ts-rh">${esc(X(s.items.length > 1 ? 'tsCau2' : 'tsCau', { cau: qn(s) }))}</h3><div class="ts-two"><div class="ts-docs">${docs(s, c)}</div><div class="card eq ts-set">${top}${Q}</div></div></section>`;
    }).join('');
  }

  /* Tự phát câu kế tiếp như phòng thi: hết một đoạn thì chờ (5 giây mỗi câu Part 1, 2; 8 giây mỗi câu Part 3, 4), rồi phát đoạn sau, qua phần sau luôn */
  const next = (au) => (au.t ? `<span role="status">${esc(X('tsWait', { cau: au.name, giay: au.left }))}</span><button class="btn btn-sm b-o" data-tsact="now">${esc(X('tsNow'))}</button><button class="btn btn-sm b-o" data-tsact="hold">${esc(X('tsHold'))}</button>` : '');
  const paint = (au) => { const el = document.getElementById('ts-next'); if (el) el.innerHTML = next(au); };
  function clear(au) { if (au.t) clearInterval(au.t); au.t = null; au.go = null; }
  /* parts: các phần đã build; g: bộ vừa nghe xong; fire(pi, set): mở phần pi và phát bộ đó */
  function ended(au, parts, g, played, plays, fire) {
    clear(au); if (au.off) return paint(au);
    const all = []; parts.forEach((P, pi) => (P._sets || []).forEach((s) => all.push([pi, s, P]))); const i = all.findIndex((x) => x[1].g === g); if (i < 0) return;
    const nx = all.slice(i + 1).find((x) => url(x[2], x[1]) && (played[x[1].g] || 0) < plays); if (!nx) return paint(au);
    const cur = all[i]; au.left = cur[2].fixed ? Math.max(1, +cur[2].gap || 5) : Math.max(1, +cur[2].gap || 8) * cur[1].items.length;
    au.name = qn(nx[1]); au.go = () => { clear(au); fire(nx[0], nx[1]); };
    au.t = setInterval(() => { au.left--; if (au.left <= 0) return au.go(); paint(au); }, 1000); paint(au);
  }
  /* Bấm nút trong thanh tự phát; true = đã xử lý */
  function click(au, d) { if (d.tsact === 'now') { if (au.go) au.go(); return true; } if (d.tsact === 'hold') { clear(au); paint(au); return true; } return false; }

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
  const scoreHTML = (s) => `<div class="ts-score"><small>${esc(X('tsEst'))}</small><b>${s.lo} – ${s.hi}</b><span>${esc(X('tsEstLR', { nghe: s.l, doc: s.r }))}</span><p class="muted">${esc(X('tsEstNote'))}</p></div>`;
  /* Sổ câu sai: tranh, bảng, bài đọc của bộ chứa câu đó */
  const context = (s) => art(s) + (s.table ? table(s.table) : '') + (s.docs ? `<details class="ws-ctx"><summary>${icon.book ? icon.book(14) : ''} Xem đoạn văn</summary><div class="ws-ctx-b">${s.docs.map((d) => `<b>${esc(d.h)}</b>${(d.text || []).map((p) => `<p>${esc(p).replace(/\(\((\d+)\)\)/g, '(…)')}</p>`).join('')}`).join('')}</div></details>` : '');
  A.mockSets = { context, build, html, ended, click, clear, score, scoreHTML };
})(window.App);
