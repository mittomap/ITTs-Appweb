/* Bài giảng dạng chữ có đánh dấu nhẹ (nội dung nhập trên OLMS, hoặc gõ trong trình soạn):
   "## " tiêu đề nhỏ, "- " gạch đầu dòng, "| a | b |" bảng (dòng đầu là tên cột), "**chữ**" in đậm, "{-chữ-}" chữ đỏ (chỗ sai), "{+chữ+}" chữ xanh (chỗ đúng). Mỗi phần tử của mảng là một đoạn.
   Dùng: A.rich(mảng đoạn) trả về HTML. Kiểu chữ: .rich trong app.css. */
(function (A) {
  /* Đoạn không nói về đúng / sai mà tô đỏ là để nhấn: hiện chữ đậm nền vàng nhạt, để dành màu đỏ cho chỗ sai */
  let nhan = false; const DUNGSAI = /\{\+|\bsai\b|lỗi|không (?:nói|viết|dùng)|[✗✕❌✖]/i;
  const inl = (t) => A.esc(t).replace(/\/[^\s/<>]{2,24}\//g, (m) => (/[ˈˌəɪʊɔæʌɒɜɑθðʃʒŋː]/.test(m) ? `<span class="r-ipa whitespace-nowrap">${m}</span>` : m)) /* phiên âm không ngắt dòng giữa chừng */.replace(/\{([-+])([\s\S]+?)\1\}/g, (m, k, x) => `<span class="${k === '+' ? 'r-dung text-grnI font-semibold' : nhan ? 'r-nhan' : 'r-sai'}">${x}</span>`).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  const isRow = (l) => /^\|.*\|$/.test(l.trim());
  const cells = (l) => l.trim().slice(1, -1).split(/\s\|(?=\s)|^\|\s?|\s?\|$/).map((x) => x.trim());
  /* Dòng đầu lặp lại cùng một nhóm cột (Số | Chữ | Số | Chữ): trả về số cột của một nhóm */
  const lapCot = (R) => { const h = R[0].map((x) => x.toLowerCase()), n = h.length; if (n < 4) return 0; for (let k = 2; k <= n / 2; k++) if (n % k === 0 && h.slice(0, k).every(Boolean) && h.every((x, i) => x === h[i % k])) return k; return 0; };
  const table = (L) => {
    const R = L.map(cells), n = Math.max(...R.map((r) => r.length));
    const lap = lapCot(R), ten = (i) => A.esc(R[0][i].replace(/\*\*|\{[-+]|[-+]\}/g, '').trim()), cotSai = /^[^\p{L}]*(sai|câu sai|lỗi)$/iu.test(ten(0)); /* cột câu sai không in đậm, kẻo nhớ nhầm câu sai */
    const hang = (r) => `<tr>${r.map((x, i) => (i ? `<td>${inl(x)}</td>` : (cotSai ? `<td data-c="${ten(0)}">${inl(x)}</td>` : `<td><b>${inl(x)}</b></td>`))).join('')}</tr>`;
    /* Dòng gộp theo đúng thứ tự đọc của bảng gốc. Điện thoại một bảng; máy tính chia hai bảng cạnh nhau, đọc hết cột trái rồi sang cột phải */
    if (lap) {
      const D = R.slice(1).flatMap((r) => Array.from({ length: n / lap }, (_, k) => r.slice(k * lap, k * lap + lap))).filter((r) => r.some(Boolean)), nua = D.length > 5 ? Math.ceil(D.length / 2) : D.length;
      const bang = (X, c) => `<table class="rich-t${c}"><thead><tr>${R[0].slice(0, lap).map((x) => `<th>${inl(x)}</th>`).join('')}</tr></thead><tbody>${X.map(hang).join('')}</tbody></table>`;
      return bang(D, ' rich-gop') + `<div class="rich-lap grid grid-cols-[repeat(2,minmax(0,1fr))] gap-3 [align-items:start]">${bang(D.slice(0, nua), '')}${nua < D.length ? bang(D.slice(nua), '') : ''}</div>`;
    }
    /* Bảng rộng: điện thoại xếp mỗi hàng thành một khối, ô nào mang tên cột đó (data-c), không phải kéo ngang */
    const rong = n > 3 || (n === 3 && R.slice(1).some((r) => r.filter((x) => x.length > 24).length > 1));
    return `<div class="table-wrap"><table class="rich-t${rong ? ' wide' : ''}"><thead><tr>${R[0].map((x) => `<th>${inl(x)}</th>`).join('')}</tr></thead><tbody>${R.slice(1).map((r) => `<tr>${r.map((x, i) => (i ? `<td${rong && R[0][i] ? ` data-c="${ten(i)}"` : ''}>${inl(x)}</td>` : (cotSai ? `<td data-c="${ten(0)}">${inl(x)}</td>` : `<td><b>${inl(x)}</b></td>`))).join('')}</tr>`).join('')}</tbody></table></div>`;
  };
  const ANH = /^(?:[-•]\s+)?Ảnh: .{2,60} \/ (Pexels|Unsplash|Pixabay|Wikimedia)/; /* dòng ghi nguồn ảnh: chữ nhỏ, không thành gạch đầu dòng của bài */
  A.rich = (paras) => (paras || []).map((p) => {
    const L = String(p || '').split('\n').filter((l) => l.trim()); nhan = !DUNGSAI.test(p); let h = '', i = 0;
    while (i < L.length) {
      const l = L[i];
      if (isRow(l)) { const g = []; while (i < L.length && isRow(L[i])) g.push(L[i++]); h += g.length > 1 ? table(g) : `<p>${inl(cells(g[0]).join(' · '))}</p>`; continue; }
      if (ANH.test(l)) { h += `<p class="r-anh">${inl(l.replace(/^[-•]\s+/, ''))}</p>`; i++; continue; }
      if (/^##\s/.test(l)) { h += `<h5>${inl(l.replace(/^##\s+/, ''))}</h5>`; i++; continue; }
      if (/^[-•]\s/.test(l)) { let u = ''; while (i < L.length && /^[-•]\s/.test(L[i]) && !ANH.test(L[i])) u += `<li>${inl(L[i++].replace(/^[-•]\s+/, ''))}</li>`; h += `<ul>${u}</ul>`; continue; }
      const g = []; while (i < L.length && !isRow(L[i]) && !/^(##|[-•])\s/.test(L[i])) g.push(inl(L[i++])); h += `<p>${g.join('<br>')}</p>`;
    }
    return h;
  }).join('');
  /* Đề dài gộp cả lệnh, khung từ, ví dụ, gợi ý trong một đoạn: tiêu đề chỉ giữ câu lệnh, mỗi phần còn lại một dòng chữ thường, khung từ thành hàng nhãn. Trả về [câu lệnh, HTML phần còn lại] */
  const DE = /\s+(?=(?:Dùng từ trong khung|Từ trong khung|Từ cho sẵn|Hộp từ|Từ mới|Ví dụ mẫu|Ví dụ|Mẫu|Gợi ý|Mẹo|Lưu ý)(?: \([^)]*\))?\s*:)/;
  /* Câu lệnh dài dồn một khối: câu "làm gì" (Đọc, Nghe, Chọn, Điền…) đứng riêng làm tiêu đề, thời gian và lời dặn xuống dưới bằng chữ thường */
  const LENH = /^(Chọn|Điền|Viết|Nghe|Đọc|Nối|Sắp xếp|Xếp|Hoàn thành|Trả lời|Nói|Chỉ đọc|Kéo|Ghép|Sửa|Dùng|Tìm|Đặt|Nhìn)(?=\s(?!để kiểm tra))/;
  const tachLenh = (t) => {
    if (t.length <= 110) return [t, ''];
    const C = t.split(/(?<=[.?!…])\s+(?=[\p{Lu}“"🕘⏱])/u), i = C.findIndex((x) => LENH.test(x)); if (C.length < 2 || i < 0) return [t, ''];
    let j = i + 1, n = C[i].length; while (j < C.length && LENH.test(C[j]) && n + C[j].length < 110) n += C[j++].length;
    return [C.slice(i, j).join(' '), C.slice(0, i).concat(C.slice(j)).join(' ')];
  };
  A.deBai = (t) => {
    const dv = /^(Ví dụ(?: mẫu)?: .+?(?:→|->|=) [^·]+?) · (.{8,})$/s.exec(String(t || '')); if (dv) t = dv[2].trim() + ' ' + dv[1].trim(); /* ví dụ đứng trước câu lệnh */
    const L = String(t || '').split(DE); const don = L.length < 2 || L[0].length < 8, [de, them] = tachLenh((don ? String(t || '') : L[0]).trim()), dan = them ? `<p>${A.esc(them)}</p>` : '';
    if (don) return [de, dan && `<div class="q-ghi grid gap-1.5 text-15 leading-[1.55] text-ink2 [&_p]:m-0 [&_p]:whitespace-pre-line">${dan}</div>`];
    return [de, `<div class="q-ghi grid gap-1.5 text-15 leading-[1.55] text-ink2 [&_p]:m-0 [&_p]:whitespace-pre-line">${dan}${L.slice(1).map((x) => { const i = x.indexOf(':'), n = x.slice(0, i), v = x.slice(i + 1).trim(), tu = /khung|sẵn|Hộp/.test(n) ? v.replace(/\.$/, '').split(' · ') : [];
      return tu.length > 2 && tu.every((y) => y.length < 28) ? `<p><b>${A.esc(n)}:</b> ${tu.map((y) => `<span class="tag t-gray">${A.esc(y)}</span>`).join(' ')}</p>` : `<p><b>${A.esc(n)}:</b> ${A.esc(v)}</p>`; }).join('')}</div>`];
  };
  A.richWide = (paras) => (paras || []).some((p) => String(p || '').split('\n').some((l, i, L) => isRow(l) && cells(l).length > 3 && !lapCot([cells(L.find(isRow))])));
  /* Bản chữ trơn để đọc to, tìm kiếm */
  A.richText = (paras) => (paras || []).join('\n').replace(/\*\*|\{[-+]|[-+]\}|^##\s+/gm, '').replace(/^\|\s*|\s*\|$/gm, '').replace(/\s\|\s/g, ' · ');
})(window.App);
