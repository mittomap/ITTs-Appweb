import { type ReactNode } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { A, Qt } from './nen';

/* Gốc React của trang quản trị. Mỗi lần admin.js gọi vẽ lại thì cả trang dựng lại từ dữ liệu, React chỉ sửa chỗ đổi nên giữ con trỏ, chỗ cuộn, khung video */
let goc: Root | null = null;
/* chiKhung: chỉ vẽ lại menu, thanh trên (navRedraw), nút trong ruột trang đang chờ máy chủ thì vẫn khóa */
export function ve(o: HTMLElement, than: ReactNode, chiKhung = false) {
  /* Khung báo lỗi (guard.js) đã thay ruột trang: bỏ gốc cũ, vẽ lại từ đầu, kẻo các lần sau vẽ vào chỗ không còn trên trang */
  if (goc && o.querySelector(':scope > .qtr-crash')) {
    try {
      goc.unmount();
    } catch {
      /* thẻ cũ đã bị gỡ */
    }
    goc = null;
  }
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
  o.querySelectorAll<HTMLButtonElement>('[data-tat],[data-sure],[data-dang]').forEach((b) => {
    const d = b.dataset;
    if (d.tat) b.disabled = d.tat === 'mo';
    if (d.dang) A.busyMark(b, false);
    delete d.tat;
    delete d.sure;
    delete d.dang;
  });
}
/* Vẽ một mảnh vào thẻ riêng ngoài trang (hộp thoại, khung nổi). than = null thì gỡ */
const rieng = new WeakMap<HTMLElement, Root>();
export function gan(o: HTMLElement, than: ReactNode) {
  let g = rieng.get(o);
  if (than == null) {
    if (g) g.unmount();
    rieng.delete(o);
    return;
  }
  if (!g) {
    o.textContent = '';
    rieng.set(o, (g = createRoot(o)));
  }
  flushSync(() => g.render(than));
}
/* Ruột trang. key theo địa chỉ: sang trang khác thì dựng mới, không giữ ô nhập, thẻ gập của trang trước */
export function Ruot({ trang, dau, cuoi, children }: { trang: string; dau?: ReactNode; cuoi?: ReactNode; children: ReactNode }) {
  return (
    <main key={trang} className="qtr-content" id="qtr-content">
      {dau}
      {children}
      {cuoi}
    </main>
  );
}
export const trangDang = () => String(Qt.route) + (Qt.mqMsg() ? '/tin' : '');
