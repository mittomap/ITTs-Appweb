/* Bài giảng dạng chữ có đánh dấu nhẹ (nội dung nhập trên OLMS, hoặc gõ trong trình soạn):
   "## " tiêu đề nhỏ, "- " gạch đầu dòng, "| a | b |" bảng (dòng đầu là tên cột), "**chữ**" in đậm, "{-chữ-}" chữ đỏ (chỗ sai), "{+chữ+}" chữ xanh (chỗ đúng). Mỗi phần tử của mảng là một đoạn.
   Dùng: A.rich(mảng đoạn) trả về HTML. Kiểu chữ: .rich trong app.css. */
(function (A) {
  const inl = (t) => A.esc(t).replace(/\{([-+])([\s\S]+?)\1\}/g, (m, k, x) => `<span class="${k === '-' ? 'r-sai' : 'r-dung'}">${x}</span>`).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  const isRow = (l) => /^\|.*\|$/.test(l.trim());
  const cells = (l) => l.trim().slice(1, -1).split(/\s\|\s|^\|\s?|\s?\|$/).map((x) => x.trim());
  const table = (L) => {
    const R = L.map(cells), n = Math.max(...R.map((r) => r.length));
    return `<div class="table-wrap"><table class="rich-t${n > 3 ? ' wide' : ''}"><thead><tr>${R[0].map((x) => `<th>${inl(x)}</th>`).join('')}</tr></thead><tbody>${R.slice(1).map((r) => `<tr>${r.map((x, i) => (i ? `<td>${inl(x)}</td>` : `<td><b>${inl(x)}</b></td>`)).join('')}</tr>`).join('')}</tbody></table></div>`;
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
  A.richWide = (paras) => (paras || []).some((p) => String(p || '').split('\n').some((l) => isRow(l) && cells(l).length > 3));
  /* Bản chữ trơn để đọc to, tìm kiếm */
  A.richText = (paras) => (paras || []).join('\n').replace(/\*\*|\{[-+]|[-+]\}|^##\s+/gm, '').replace(/^\|\s*|\s*\|$/gm, '').replace(/\s\|\s/g, ' · ');
})(window.App);
