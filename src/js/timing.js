/* Nhận xét thời gian làm bài: ghi thời gian từng câu khi làm có bộ đếm, rồi ở màn kết quả chỉ ra
   câu nào tốn thời gian, câu nào làm vội rồi sai, câu nào đổi đáp án đúng thành sai, kèm lời khuyên chiến thuật.
   Dùng số giây còn lại của đồng hồ làm bài (left / D.left), không tự đo giờ riêng. */
(function (A) {
  const { esc, icon } = A;
  const mmss = (s) => { s = Math.max(0, Math.round(s)); return s >= 60 ? Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : s + ' giây'; };

  A.tm = {
    blank: () => ({ t: {}, f: {}, ch: {}, p: 0 }),
    /* Chọn đáp án ở giây thứ el (tính từ đầu phần thi): thời gian từ lần thao tác trước tính cho câu này */
    pick(R, i, k, prev, el) {
      if (!R) return;
      R.t[i] = (R.t[i] || 0) + Math.max(0, el - (R.p || 0)); R.p = el;
      if (R.f[i] == null) R.f[i] = k; else if (prev != null && prev !== k) R.ch[i] = (R.ch[i] || 0) + 1;
    },
    /* Chuyển sang bài/tab khác: thời gian đọc bài mới tính cho câu đầu tiên được chọn ở đó */
    mark(R, el) { if (R) R.p = el; },

    /* Gom số liệu một bài trắc nghiệm. qs: [{ a: đáp án đúng, type?: tên dạng, tip?: mẹo }] */
    mcq(R, qs, picks, limit, used, listen) {
      R = R || A.tm.blank();
      const n = qs.length, pace = limit / n, quick = Math.max(12, pace * 0.2);
      const rows = qs.map((q, i) => ({ no: i + 1, t: R.t[i] || 0, seen: R.f[i] != null, ans: picks[i] != null, ok: picks[i] === q.a, flip: R.f[i] === q.a && picks[i] !== q.a, type: q.type, tip: q.tip }));
      const answered = rows.filter((r) => r.ans);
      return {
        n, pace, used, limit, listen, rows,
        blank: rows.filter((r) => !r.ans),
        hurried: listen ? [] : answered.filter((r) => !r.ok && r.seen && r.t < quick),
        slow: listen ? [] : answered.filter((r) => r.t > pace * 2).sort((x, y) => y.t - x.t),
        flips: rows.filter((r) => r.flip),
        avg: answered.length ? answered.reduce((s, r) => s + r.t, 0) / answered.length : 0
      };
    },

    /* Lời khuyên cho bài trắc nghiệm, tối đa 3 ý, ý quan trọng nhất trước */
    mcqTips(S) {
      const out = [], spare = S.limit - S.used, nearEnd = spare <= Math.max(30, S.limit * 0.03);
      if (S.blank.length && nearEnd) out.push(`Hết giờ mà còn <b>${S.blank.length} câu bỏ trống</b>. Mỗi câu chỉ nên dành khoảng ${mmss(S.pace)}. Nếu một câu mất quá 2 phút, bạn chọn tạm một đáp án, nhớ số câu rồi quay lại sau. Câu bỏ trống thì chắc chắn mất điểm.`);
      else if (S.blank.length) out.push(`Bạn nộp khi còn ${mmss(spare)} nhưng vẫn bỏ trống <b>${S.blank.length} câu</b>. Chọn sai không bị trừ điểm, nên đừng để trống câu nào.`);
      if (S.hurried.length >= 2 || (S.hurried.length && spare > S.limit * 0.2)) out.push(`<b>${S.hurried.length} câu làm vội rồi sai</b> (dưới ${mmss(Math.max(12, S.pace * 0.2))} mỗi câu: ${S.hurried.slice(0, 8).map((r) => r.no).join(', ') + (S.hurried.length > 8 ? '…' : '')})${spare > S.limit * 0.15 ? `, trong khi bạn còn dư ${mmss(spare)}` : ''}. Bạn gạch từ khóa trong câu hỏi, tìm đúng chỗ trong bài rồi hãy chọn.`);
      if (S.flips.length) out.push(`<b>${S.flips.length} câu đã chọn đúng rồi đổi sang sai</b> (câu ${S.flips.map((r) => r.no).join(', ')}). Chỉ đổi đáp án khi tìm được bằng chứng rõ ràng trong bài, đừng đổi vì phân vân.`);
      if (S.slow.length >= 2) {
        const by = {}; S.slow.forEach((r) => { if (r.type) { by[r.type] = by[r.type] || { n: 0, t: 0, tip: r.tip }; by[r.type].n++; by[r.type].t += r.t; } });
        const top = Object.keys(by).sort((x, y) => by[y].n - by[x].n)[0];
        if (top && by[top].n >= 2) out.push(`Dạng <b>${esc(top)}</b> tốn thời gian nhất (${by[top].n} câu, trung bình ${mmss(by[top].t / by[top].n)} mỗi câu). ${esc(by[top].tip || '')}`);
        else out.push(`Có ${S.slow.length} câu tốn hơn gấp đôi thời gian trung bình cho phép (câu ${S.slow.slice(0, 4).map((r) => r.no).join(', ')}). Khi gặp câu khó, bạn làm câu khác trước rồi quay lại sau.`);
      }
      if (!out.length) out.push(S.listen ? 'Bạn làm hết các câu và không đổi đáp án đúng thành sai. Bạn giữ thói quen đọc trước câu hỏi trong lúc chờ đoạn nghe nhé.' : `Phân bổ thời gian ổn: trung bình ${mmss(S.avg)} mỗi câu, trong mức ${mmss(S.pace)} của đề. Nếu còn thời gian, bạn soát lại những câu còn phân vân.`);
      return out.slice(0, 3);
    },

    /* Lời khuyên cho bài Viết */
    writeTips(o) {
      const out = [], spare = o.limit - o.used, wpm = o.used > 30 ? o.words / (o.used / 60) : 0;
      if (o.words < o.min) out.push(`Bài mới có <b>${o.words}/${o.min} từ</b>, thiếu số từ sẽ bị trừ điểm. Bạn nên dành 3–5 phút đầu lập dàn ý (mở bài, 2–3 ý chính, kết bài) rồi viết liền một mạch, phần sửa câu để cuối cùng.`);
      if (o.words >= o.min && spare > o.limit * 0.3) out.push(`Bạn nộp sớm ${mmss(spare)}. Bạn nên dùng 3–5 phút cuối để soát lại chính tả, thì của động từ, số ít số nhiều và mạo từ.`);
      if (wpm && wpm < 6 && o.used > o.limit * 0.5) out.push(`Tốc độ viết khoảng ${Math.round(wpm)} từ mỗi phút, hơi chậm so với giờ thi. Bạn luyện thêm Câu mẫu Writing để có sẵn các câu mở bài, chuyển ý và kết bài nhé.`);
      if (!out.length) out.push(`Viết đủ ${o.words} từ trong ${mmss(o.used)}. Tốc độ viết như vậy là tốt. Bạn so với bài mẫu để học thêm từ vựng và cấu trúc câu nhé.`);
      return out.slice(0, 3);
    },

    /* Khung nhận xét: các ô số liệu + danh sách câu đáng chú ý + lời khuyên */
    box(title, tiles, extra, tips) {
      return `<section class="card pad tm-box" aria-label="${esc(title)}"><div class="tm-h flex items-center gap-2 text-ink">${icon.clock(18)}<b>${esc(title)}</b></div>
        <div class="grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-2.5">${tiles.map((x) => `<div class="tm-tile${x[2] ? ' ' + x[2] : ''}"><b>${x[0]}</b><small>${x[1]}</small></div>`).join('')}</div>
        ${extra || ''}
        <ul class="tm-tips [list-style:none] m-0 p-0 flex flex-col gap-2 [&_svg]:flex-none [&_svg]:mt-0.75 [&_svg]:text-amb [&_li]:text-15">${tips.map((t) => `<li>${icon.bulb(15)}<span>${t}</span></li>`).join('')}</ul></section>`;
    },
    slowList(S) {
      const L = S.slow.slice(0, 5); if (!L.length) return '';
      return `<div class="tm-slow [&_small]:text-[12.5px] [&_small]:font-semibold [&_small]:text-mute [&_div]:flex [&_div]:flex-wrap [&_div]:gap-1.5 [&_div]:mt-1.5 [&_span]:gap-1.5"><small>Câu tốn nhiều thời gian nhất</small><div>${L.map((r) => `<span class="${r.ok ? 'ok' : 'no'}">Câu ${r.no} · ${mmss(r.t)} ${r.ok ? icon.check(14) : icon.x(14)}</span>`).join('')}</div></div>`;
    },

    /* Nhận xét cho cả bài Thi thử: bảng thời gian từng phần + lời khuyên chung (tối đa 4 ý) */
    mock(o) {
      const row = (name, used, lim, sub) => `<tr><th scope="row">${name}</th><td><b>${mmss(used)}</b> / ${Math.round(lim / 60)} phút</td><td>${sub}</td></tr>`;
      const tips = [], R = o.R, Ls = o.L.S, W = o.W;
      const rt = A.tm.mcqTips(R.S).filter((t) => !/^Phân bổ thời gian ổn/.test(t));
      rt.slice(0, 2).forEach((t) => tips.push('<b>Đọc:</b> ' + t));
      const longP = R.pass.map((p, i) => Object.assign({ no: i + 1 }, p)).filter((p) => p.t > 20 * 60).sort((x, y) => y.t - x.t)[0];
      if (longP) tips.push(`<b>Đọc:</b> Bài ${longP.no} mất ${mmss(longP.t)}, mỗi bài chỉ nên khoảng 15 phút. Bạn đọc câu hỏi trước, tìm nhanh đoạn có thông tin rồi mới đọc kỹ đoạn đó.`);
      if (Ls.blank.length) tips.push(`<b>Nghe:</b> còn ${Ls.blank.length} câu bỏ trống. Nếu nghe không kịp, bạn vẫn chọn tạm một đáp án rồi đọc trước câu tiếp theo.`);
      else if (Ls.flips.length) tips.push(`<b>Nghe:</b> ${Ls.flips.length} câu đã chọn đúng rồi đổi sang sai. Với bài nghe, đáp án chọn ngay khi nghe thường đáng tin hơn.`);
      const [t1, t2] = W.tasks;
      if (t1.t + t2.t > 0 && t1.t > 25 * 60 && t2.t < 35 * 60) tips.push(`<b>Viết:</b> Task 1 mất ${mmss(t1.t)}, Task 2 chỉ còn ${mmss(t2.t)}. Task 2 chiếm 2/3 điểm Viết, nên làm Task 1 trong khoảng 20 phút.`);
      W.tasks.forEach((x, i) => { if (x.w < x.min) tips.push(`<b>Viết:</b> Task ${i + 1} mới có ${x.w}/${x.min} từ. Bạn lập dàn ý nhanh trong 3 phút rồi viết liền để kịp đủ số từ.`); });
      if (!tips.length) tips.push('Bạn chia thời gian giữa các phần hợp lý. Lần sau, bạn thử để dư 3–5 phút mỗi phần để soát lại bài nhé.');
      const pass = R.pass.map((p, i) => `Bài ${i + 1}: ${p.t ? mmss(p.t) + ', ' : ''}đúng ${p.r}/${p.n}`).join('<br>');
      const wsub = W.tasks.map((x, i) => `Task ${i + 1}: ${x.t ? mmss(x.t) + ' · ' : ''}${x.w}/${x.min} từ`).join('<br>');
      return `<section class="card pad tm-box" aria-label="Nhận xét thời gian làm bài"><div class="tm-h flex items-center gap-2 text-ink">${icon.clock(18)}<b>Nhận xét thời gian làm bài</b></div>
        <div class="table-wrap"><table class="tm-tab w-full [border-collapse:collapse] text-14 [&_th]:w-17.5 [&_td:nth-child(2)]:whitespace-nowrap [&_td:last-child]:text-mute"><tbody>${row('Nghe', Ls.used, Ls.limit, `${Ls.n - Ls.blank.length}/${Ls.n} câu đã làm${Ls.flips.length ? ` · ${Ls.flips.length} câu đổi đúng thành sai` : ''}`)}${row('Đọc', R.S.used, R.S.limit, pass)}${row('Viết', W.used, W.limit, wsub)}</tbody></table></div>
        ${A.tm.slowList(R.S).replace('Câu tốn nhiều thời gian nhất', 'Câu Đọc tốn nhiều thời gian nhất')}
        <ul class="tm-tips [list-style:none] m-0 p-0 flex flex-col gap-2 [&_svg]:flex-none [&_svg]:mt-0.75 [&_svg]:text-amb [&_li]:text-15">${tips.slice(0, 4).map((t) => `<li>${icon.bulb(15)}<span>${t}</span></li>`).join('')}</ul></section>`;
    },

    /* Nhận xét cho một bài Luyện tập có bộ đếm */
    practice(T, R, picks, left, text) {
      const limit = T.mins * 60, used = Math.min(limit, Math.max(0, limit - left));
      if (T.skill === 'writing') {
        const w = A.words(text || '');
        return A.tm.box('Nhận xét thời gian làm bài', [[mmss(used), 'Thời gian dùng / ' + T.mins + ' phút'], [w + '/' + T.min, 'Số từ', w >= T.min ? 'good' : 'bad'], [used > 30 ? Math.round(w / (used / 60)) : '–', 'Từ mỗi phút']], '', A.tm.writeTips({ words: w, min: T.min, limit, used }));
      }
      if (!T.qs) return '';
      const qs = T.qs.map((q) => { const M = A.QTYPES && A.QTYPES[A.qtype(T, q)]; return { a: q.a, type: M && M.name, tip: M && M.tip }; });
      const S = A.tm.mcq(R, qs, picks, limit, used, T.skill === 'listening');
      const tiles = [[mmss(used), 'Thời gian dùng / ' + T.mins + ' phút'], [S.listen ? S.n - S.blank.length + '/' + S.n : mmss(S.avg), S.listen ? 'Câu đã làm' : 'Trung bình mỗi câu (mức đề ' + mmss(S.pace) + ')']];
      if (!S.listen) tiles.push([S.hurried.length, 'Làm vội rồi sai', S.hurried.length ? 'bad' : 'good']);
      tiles.push([S.flips.length, 'Đổi đúng thành sai', S.flips.length ? 'bad' : 'good']);
      return A.tm.box('Nhận xét thời gian làm bài', tiles, A.tm.slowList(S), A.tm.mcqTips(S));
    }
  };
})(window.App);
