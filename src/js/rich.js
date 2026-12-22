/* Bài giảng dạng chữ có đánh dấu nhẹ (nội dung nhập trên OLMS, hoặc gõ trong trình soạn):
   "## " tiêu đề nhỏ, "- " gạch đầu dòng, "| a | b |" bảng (dòng đầu là tên cột), "**chữ**" in đậm, "{-chữ-}" chữ đỏ (chỗ sai), "{+chữ+}" chữ xanh (chỗ đúng). Mỗi phần tử của mảng là một đoạn.
   Dùng: A.rich(mảng đoạn) trả về HTML. Kiểu chữ: .rich trong app.css. */
(function (A) {
  const inl = (t) => A.esc(t).replace(/\{([-+])([\s\S]+?)\1\}/g, (m, k, x) => `<span class="${k === '-' ? 'r-sai' : 'r-dung'}">${x}</span>`).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  const isRow = (l) => /^\|.*\|$/.test(l.trim());
  const cells = (l) => l.trim().slice(1, -1).split(/\s\|(?=\s)|^\|\s?|\s?\|$/).map((x) => x.trim());
  /* Dòng đầu lặp lại cùng một nhóm cột (Số | Chữ | Số | Chữ): trả về số cột của một nhóm */
  const lapCot = (R) => { const h = R[0].map((x) => x.toLowerCase()), n = h.length; if (n < 4) return 0; for (let k = 2; k <= n / 2; k++) if (n % k === 0 && h.slice(0, k).every(Boolean) && h.every((x, i) => x === h[i % k])) return k; return 0; };
  const table = (L) => {
    const R = L.map(cells), n = Math.max(...R.map((r) => r.length));
    const lap = lapCot(R);
    const hang = (r) => `<tr>${r.map((x, i) => (i ? `<td>${inl(x)}</td>` : `<td><b>${inl(x)}</b></td>`)).join('')}</tr>`;
    /* máy tính giữ nhiều bảng nhỏ cạnh nhau; điện thoại gộp thành một bảng, đọc theo đúng thứ tự từng hàng của bảng gốc */
    if (lap) return `<table class="rich-t rich-gop"><thead><tr>${R[0].slice(0, lap).map((x) => `<th>${inl(x)}</th>`).join('')}</tr></thead><tbody>${R.slice(1).flatMap((r) => Array.from({ length: n / lap }, (_, k) => r.slice(k * lap, k * lap + lap))).filter((r) => r.some(Boolean)).map(hang).join('')}</tbody></table><div class="rich-lap">${Array.from({ length: n / lap }, (_, k) => `<table class="rich-t"><thead><tr>${R[0].slice(0, lap).map((x) => `<th>${inl(x)}</th>`).join('')}</tr></thead><tbody>${R.slice(1).map((r) => r.slice(k * lap, k * lap + lap)).filter((r) => r.some(Boolean)).map((r) => `<tr>${r.map((x, i) => (i ? `<td>${inl(x)}</td>` : `<td><b>${inl(x)}</b></td>`)).join('')}</tr>`).join('')}</tbody></table>`).join('')}</div>`;
    const rong = n > 3 || (n === 3 && R.slice(1).some((r) => r.filter((x) => x.length > 45).length > 1));
    return `${rong ? `<small class="rich-keo">${A.esc((A.UI_TEXT || {}).lsKeo || 'Kéo ngang để xem hết bảng')}</small>` : ''}<div class="table-wrap"><table class="rich-t${rong ? ' wide' : ''}${n > 3 || (n > 2 && R.some((r) => r.some((x) => x.length > 30))) ? ' the' : ''}"><thead><tr>${R[0].map((x) => `<th>${inl(x)}</th>`).join('')}</tr></thead><tbody>${R.slice(1).map((r) => `<tr>${r.map((x, i) => (i ? `<td data-l="${A.esc(R[0][i] || '')}">${inl(x)}</td>` : `<td><b>${inl(x)}</b></td>`)).join('')}</tr>`).join('')}</tbody></table></div>`;
  };
  A.rich = (paras) => (paras || []).map((p) => {
    const L = String(p || '').split('\n').filter((l) => l.trim()); let h = '', i = 0;
    while (i < L.length) {
      const l = L[i];
      if (isRow(l)) { const g = []; while (i < L.length && isRow(L[i])) g.push(L[i++]); h += g.length > 1 ? table(g) : `<p>${inl(cells(g[0]).join(' · '))}</p>`; continue; }
      if (/^##\s/.test(l)) { h += `<h5>${inl(l.replace(/^##\s+/, ''))}</h5>`; i++; continue; }
      if (/^[-•]\s/.test(l)) { let u = ''; while (i < L.length && /^[-•]\s/.test(L[i])) u += `<li>${inl(L[i++].replace(/^[-•]\s+/, ''))}</li>`; h += `<ul>${u}</ul>`; continue; }
      const g = []; while (i < L.length && !isRow(L[i]) && !/^(##|[-•])\s/.test(L[i])) g.push(inl(L[i++])); h += `<p>${g.join('<br>')}</p>`;
    }
    return h;
  }).join('');
  /* Đề dài gộp cả lệnh, khung từ, ví dụ, gợi ý trong một đoạn: tiêu đề chỉ giữ câu lệnh, mỗi phần còn lại một dòng chữ thường, khung từ thành hàng nhãn. Trả về [câu lệnh, HTML phần còn lại] */
  const DE = /\s+(?=(?:Dùng từ trong khung|Từ trong khung|Từ cho sẵn|Hộp từ|Từ mới|Ví dụ mẫu|Ví dụ|Mẫu|Gợi ý|Mẹo|Lưu ý)(?: \([^)]*\))?\s*:)/;
  A.deBai = (t) => {
    const L = String(t || '').split(DE); if (L.length < 2 || L[0].length < 8) return [String(t || ''), ''];
    return [L[0].trim(), `<div class="q-ghi">${L.slice(1).map((x) => { const i = x.indexOf(':'), n = x.slice(0, i), v = x.slice(i + 1).trim(), tu = /khung|sẵn|Hộp/.test(n) ? v.replace(/\.$/, '').split(' · ') : [];
      return tu.length > 2 && tu.every((y) => y.length < 28) ? `<p><b>${A.esc(n)}:</b> ${tu.map((y) => `<span class="tag t-gray">${A.esc(y)}</span>`).join(' ')}</p>` : `<p><b>${A.esc(n)}:</b> ${A.esc(v)}</p>`; }).join('')}</div>`];
  };
  A.richWide = (paras) => (paras || []).some((p) => String(p || '').split('\n').some((l, i, L) => isRow(l) && cells(l).length > 3 && !lapCot([cells(L.find(isRow))])));
  /* Bản chữ trơn để đọc to, tìm kiếm */
  A.richText = (paras) => (paras || []).join('\n').replace(/\*\*|\{[-+]|[-+]\}|^##\s+/gm, '').replace(/^\|\s*|\s*\|$/gm, '').replace(/\s\|\s/g, ' · ');
})(window.App);
