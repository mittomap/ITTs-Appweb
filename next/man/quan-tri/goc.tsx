import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { A, Qt } from './nen';

/* Gốc React của trang quản trị. Mỗi lần admin.js gọi vẽ lại thì cả trang dựng lại từ dữ liệu, React chỉ sửa chỗ đổi nên giữ con trỏ, chỗ cuộn, khung video */
let goc: Root | null = null;
/* chiKhung: chỉ vẽ lại menu, thanh trên (navRedraw), nút trong ruột trang đang chờ máy chủ thì vẫn khóa */
export function ve(o: HTMLElement, than: ReactNode, chiKhung = false) {
  if (!goc) {
    o.textContent = '';
    goc = createRoot(o);
  }
  if (!chiKhung) nha(o);
  const g = goc;
  flushSync(() => g.render(than));
  /* Nút đang gửi máy chủ (A.busyBtn): vẽ lại vẫn xoay; chỗ đó đã thành nút khác thì thôi */
  o.querySelectorAll<HTMLElement & { _busy?: string | null }>('button,a').forEach((b) => {
    if (b._busy) A.busyMark(b, A.btnSig(b) === b._busy);
  });
}
/* admin.js khóa tạm nút vừa bấm, đánh dấu đã hỏi lại. React giữ nguyên thẻ nên phải gỡ dấu tạm mỗi lần vẽ lại, kẻo hàng khác dùng lại đúng nút đó */
function nha(o: HTMLElement) {
  o.querySelectorAll<HTMLButtonElement>('[data-tat],[data-sure],[data-di]').forEach((b) => {
    const d = b.dataset;
    if (d.tat) b.disabled = d.tat === 'mo';
    if (d.di) A.busyMark(b, false);
    delete d.tat;
    delete d.sure;
    delete d.di;
  });
}
/* Trình soạn bài tự vẽ vào cùng ô: gỡ gốc React trước */
export function goVe() {
  if (goc) goc.unmount();
  goc = null;
}

/* Ruột trang. key theo địa chỉ: sang trang khác thì dựng mới, không giữ ô nhập, thẻ gập của trang trước.
   Trang còn trả chuỗi HTML (src/admin/*.js chưa viết lại) thì ghi thẳng vào ô */
export function Ruot({ trang, dau, cuoi, children }: { trang: string; dau?: ReactNode; cuoi?: ReactNode; children: ReactNode }) {
  return typeof children === 'string' ? (
    <main key={trang} className="qtr-content" id="qtr-content">
      {dau}
      <Chuoi h={dau ? children.replace(/^\s*<nav class="qtr-crumb"[\s\S]*?<\/nav>/, '') : children} />
      {cuoi}
    </main>
  ) : (
    <main key={trang} className="qtr-content" id="qtr-content">
      {dau}
      {children}
      {cuoi}
    </main>
  );
}
function Chuoi({ h }: { h: string }) {
  const o = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    o.current!.innerHTML = h;
  }, [h]);
  return <div ref={o} style={{ display: 'contents' }} />;
}
export const trangDang = () => String(Qt.route) + (Qt.mqMsg() ? '/tin' : '');
