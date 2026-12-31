/* Trang quản trị › Cài đặt › Đo lường quảng cáo (docs/luong/nen-chung.md mục "Đo lường quảng cáo"). Dữ liệu: RULES.doLuong; phần vẽ: next/man/quan-tri/do-luong.tsx.
   Mỗi ô chỉ nhận đúng mẫu mã, không nhận cả đoạn script: chữ dán ở đây sẽ chạy trên máy mọi học viên. Dán cả thẻ xác minh thì tự lấy phần mã trong content="..." */
(function (A) {
  if (!window.ITTS_ADMIN || window.ITTS_PORTAL) return;
  const U = () => A.adm, MAU = { pixel: /^\d{10,20}$/, gtm: /^GTM-[A-Z0-9]{4,12}$/, fbVerify: /^[a-z0-9]{20,64}$/, ggVerify: /^[\w-]{30,100}$/ };
  const SAI = { pixel: 'Mã Pixel chỉ gồm 10 đến 20 chữ số.', gtm: 'Mã Tag Manager có dạng GTM-ABC1234.', fbVerify: 'Mã xác minh Facebook chỉ gồm chữ thường và số, không dán đoạn mã khác.', ggVerify: 'Mã Search Console là dãy chữ và số dài khoảng 43 ký tự.' };
  const lay = () => Object.assign({}, ((A.CONTENT_DEFAULTS || {}).RULES || {}).doLuong, (U().W.RULES || {}).doLuong), pub = () => Object.assign({}, ((A.CONTENT_DEFAULTS || {}).RULES || {}).doLuong, ((A.CONTENT_PUBLISHED || {}).RULES || {}).doLuong);
  const loi = {}, go = {}; /* ô nhập sai: giữ chữ vừa gõ, báo ngay dưới ô, không lưu */
  A.doLuongQt = { lay, pub, loi, go };
  A.admPages = Object.assign(A.admPages || {}, { doluong: A.qtrMan.doLuong });
  const luu = (k, v, viec) => { const R = (U().W.RULES = U().W.RULES || {}); R.doLuong = Object.assign(lay(), { [k]: v });
    if (U().saveKeys(['RULES']) < 0) { A.toast('Trình duyệt hết chỗ lưu nên chưa lưu được.', { type: 'err' }); return; } U().log(viec); A.toast('Đã lưu. Bạn nhớ xuất bản nhé.', 'ok'); };
  document.addEventListener('change', (e) => { const t = e.target, k = t.dataset && t.dataset.dl; if (!k) return;
    if (t.type === 'checkbox') { luu(k, t.checked, (t.checked ? 'Bật ' : 'Tắt ') + ({ pixelOn: 'Meta Pixel', gtmOn: 'Tag Manager', sdtOn: 'ô hỏi gửi số điện thoại cho Facebook' }[k])); return U().rerender(); }
    let v = t.value.trim(); if (/Verify$/.test(k)) { const m = v.match(/content=["']([^"']+)["']/i); if (m) v = m[1].trim(); } if (k === 'gtm') v = v.toUpperCase();
    if (v && !MAU[k].test(v)) { loi[k] = SAI[k]; go[k] = t.value; return U().rerender(); }
    delete loi[k]; delete go[k]; if (v !== lay()[k]) luu(k, v, 'Sửa ' + { pixel: 'mã Meta Pixel', gtm: 'mã Tag Manager', fbVerify: 'mã xác minh Facebook', ggVerify: 'mã Search Console' }[k]); U().rerender(); });
  if (U() && U().route() === 'doluong') U().rerender();
})(window.App);
