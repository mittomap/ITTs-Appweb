/* Luyện tập: bài làm dở, bài đã nộp gần nhất của từng đề. Màn danh sách đề, màn làm đề: next/man/luyen-tap/ */
(function (A) {
  const { store } = A;

  /* Bài luyện đã nộp gần nhất của từng đề (store.last), để học viên xem lại đáp án, giải thích: link A.url.result(id) trên thẻ đề và ở Lịch sử (Tiến độ).
     Giữ 40 đề mới nhất. Đề sửa trong admin làm đổi số câu, hay phần Nói (không lưu câu trả lời) thì không có gì để xem: trả null */
  const lastMap = () => { const s = store.get(); return s.last && typeof s.last === 'object' ? s.last : (s.last = {}); };
  A.lastResult = (id) => { const R = (store.get().last || {})[id], T = R && A.PRACTICE.find((x) => x.id === id); return T && T.skill !== 'mixed' && T.skill !== 'speaking' && (R.n || 0) === (T.qs || []).length ? R : null; };
  A.saveLast = (T, o) => { const M = lastMap(); M[T.id] = JSON.parse(JSON.stringify(Object.assign({ at: Date.now(), n: (T.qs || []).length }, o))); Object.keys(M).sort((a, b) => M[b].at - M[a].at).slice(40).forEach((k) => delete M[k]); };

  /* Bài không bấm giờ đang làm dở: { n, tot } (tot = 0: bài Viết) hoặc null */
  A.practiceDraft = (t) => { let D = null; try { D = JSON.parse(localStorage.getItem('itts-exam-' + t.id + '-l') || 'null'); } catch (e) { D = null; } if (!D) return null;
    const n = Object.keys(D.picks || {}).filter((k) => D.picks[k] != null && D.picks[k] !== '').length; return n || String(D.text || '').trim() ? { n, tot: (t.qs || []).length } : null; };

  /* Bài có bấm giờ đang làm dở trong tab này (đồng hồ vẫn chạy khi thoát ra). Đề mini: may giữ { p, clk } cùng khóa (mayTongHop.ts) */
  A.dangGio = (t) => { try { const D = JSON.parse(sessionStorage.getItem('itts-exam-' + t.id) || 'null'); return !!(D && (D.clk || (D.p && Object.keys(D.p).length))); } catch (e) { return false; } };

  /* Bấm làm một bài luyện: hỏi có bấm giờ hay không rồi mới vào (anh 31/12/2026). Bài đang làm dở thì vào tiếp đúng cách đang làm; đề mini đã xong thì mở kết quả, đề chưa mở được thì để trang đó tự nói.
     o.lai: làm lại cả đề mini, câu trả lời cũ sẽ xóa (o.lai() chạy khi chọn Không bấm giờ). Chữ: UI_TEXT cg... */
  A.chonGio = (id, o = {}) => {
    const T = (A.PRACTICE || []).find((x) => x.id === id), di = (k) => { A.loc.hash = A.url.exam(id, k); }, t = A.uiTx, e = A.esc;
    if (!T || A.PV || (!A.guestCan('p', id) && !A.testDone('p', id))) return di();
    if (T.skill === 'mixed' && !T._ol) return di(true); /* đề Tổng hợp soạn tay (TOEIC): số phút chỉ là ước lượng, không bấm giờ */
    if (A.dangGio(T)) return di(false);
    const mx = T.skill === 'mixed' ? A.mixState(T) : null;
    if (!o.lai && (mx ? mx.on || (mx.tot && mx.n >= mx.tot) : A.practiceDraft(T))) return di(true);
    const sk = T.kn || T.skill, loai = sk === 'speaking' ? 'Noi' : sk === 'writing' ? 'Viet' : '';
    const o1 = (v, icon, ten, ta) => `<button type="button" class="mx-row flex-nowrap!" data-dlg="${v}"><span class="ico bg-acT text-acI">${A.icon[icon](18)}</span><span class="flex-1 min-w-0 flex flex-col gap-0.5"><b class="text-16">${e(ten)}</b><span class="text-14 text-ink2 leading-[1.45]">${e(ta)}</span></span></button>`;
    return A.dialog({ title: e(t(o.lai ? 'mixRedoAsk' : 'cgT')), stack: !!document.querySelector('.ltd-hop'), cls: 'cg-hop',
      html: `<p class="muted">${e(o.lai ? t('mixRedoText') : T.title)}</p><div class="flex flex-col gap-2.5 w-full">${o1('gio', 'timer', t('cgCo'), t('cgCo' + (loai || 'S'), { phut: T.mins }))}${o1('khong', 'book', t('cgKhong'), t('cgKhong' + (loai || 'S')))}</div>` })
      .then((v) => { if (v === 'khong' && o.lai) o.lai(); else if (v === 'gio' || v === 'khong') di(v === 'khong'); });
  };
  /* Mọi link tới một bài luyện mà chưa ghi cách làm (thẻ đề, bảng số đề, Trang chủ, Lộ trình, Tiến độ) */
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest('a[href*="#/luyen-tap/"]'), m = a && /^#\/luyen-tap\/([\w-]+)\/([^/]+)$/.exec(a.getAttribute('href')), id = m && A.routeIds.exam(m[1], m[2]);
    if (!id || !(A.PRACTICE || []).some((x) => x.id === id)) return;
    e.preventDefault(); A.chonGio(id);
  });
})(window.App);
