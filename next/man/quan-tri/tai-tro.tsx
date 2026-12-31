import { useLayoutEffect, useRef } from 'react';

/* Trang Tài trợ thành viên: phần thân do src/admin/tai-tro.js dựng thành chuỗi HTML (đã esc). Đổ thẳng vào một khung chứ không đổi sang thẻ React (Html),
   vì trang có nhiều ô nhập, ô chọn tự giữ giá trị. Vẽ lại thì giữ con trỏ theo id của ô */
function Khung({ h }: { h: string }) {
  const o = useRef<HTMLDivElement>(null),
    cu = useRef('');
  useLayoutEffect(() => {
    const el = o.current!;
    if (cu.current === h) return;
    cu.current = h;
    const a = document.activeElement as HTMLInputElement | null,
      id = a && el.contains(a) ? a.id : '',
      s = id ? a!.selectionStart : null;
    el.innerHTML = h;
    const b = id ? (document.getElementById(id) as HTMLInputElement | null) : null;
    if (!b) return;
    b.focus({ preventScroll: true });
    if (s != null && /^(text|tel|search|url)$/.test(b.type)) b.setSelectionRange(s, s);
  });
  return <div id="tt-qt" ref={o} />;
}
export const taiTro = (h: string) => <Khung h={h} />;
