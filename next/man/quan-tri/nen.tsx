import { cloneElement, Fragment, isValidElement, useLayoutEffect, useReducer, useRef, type ComponentProps, type CSSProperties, type ReactNode } from 'react';

/* window.App: phần quản trị của nó chưa khai kiểu (kiểu các hàm app dùng chung ở nen/app.ts) */
export const A: any = (window as any).App;

/* Mảnh nền của trang quản trị và Cổng Mentor.
   Qt (window.App.qtr): dữ liệu đang sửa, địa chỉ, nhãn, việc của máy chủ. Phần đó vẫn ở src/admin/admin.js; ở đây chỉ vẽ.
   Nút và ô nhập mang data-a, data-p...; admin.js nghe ở gốc trang rồi gọi vẽ lại cả trang. */
export const Qt: any = new Proxy({}, { get: (_, k: string) => A.qtr[k], set: (_, k: string, v) => ((A.qtr[k] = v), true) });
/* Dữ liệu, việc của trang ở file riêng (src/admin/orders.js, homework.js...): file đó gắn vào window.App dưới tên này */
export const qua = (ten: string): any => new Proxy({}, { get: (_, k: string) => A[ten][k], set: (_, k: string, v) => ((A[ten][k] = v), true) });

/* chuoi`Đã lưu ${n} mục`: ghép thành một chuỗi, chỗ trống (null, undefined) thì bỏ */
export const chuoi = (s: TemplateStringsArray, ...v: unknown[]) => s.map((x, i) => x + (i < v.length && v[i] != null ? String(v[i]) : '')).join('');

/* 'width:40%;--n:3' thành kiểu của React */
export const css = (s: string) =>
  Object.fromEntries(
    s
      .split(';')
      .filter((x) => x.includes(':'))
      .map((x) => {
        const i = x.indexOf(':'),
          k = x.slice(0, i).trim();
        return [k.startsWith('--') ? k : k.replace(/-(\w)/g, (_, c: string) => c.toUpperCase()), x.slice(i + 1).trim()];
      }),
  ) as CSSProperties;

/* Nối các mảnh, chen một mảnh ngăn ở giữa */
export const noi = (L: ReactNode[], ngan: ReactNode) =>
  L.map((x, i) => (
    <Fragment key={i}>
      {i ? (isValidElement(ngan) ? cloneElement(ngan) : ngan) : null}
      {x}
    </Fragment>
  ));

/* Danh sách rỗng coi như không có, để viết được: rong(danh sách) || <Trống /> */
export const rong = (L: ReactNode[]) => (L.length ? L : null);

/* Trang Điều hành buổi tự vẽ lại liên tục: ô đang gõ thì không đụng tới */
const dangGo = (e: Element) => Qt.mqSoft && e === document.activeElement;

/* Ô nhập: người dùng gõ tự do (admin.js ghi vào bản đang sửa), mỗi lần trang vẽ lại thì ô về đúng giá trị đang có trong dữ liệu */
export function O({ value, checked, ...p }: Omit<ComponentProps<'input'>, 'value'> & { value?: any }) {
  const o = useRef<HTMLInputElement>(null),
    v = value == null ? '' : String(value),
    chon = /^(checkbox|radio)$/.test(p.type || '');
  useLayoutEffect(() => {
    const e = o.current!;
    if (dangGo(e)) return;
    if (chon) {
      if (e.checked !== !!checked) e.checked = !!checked;
    } else if (value !== undefined && p.type !== 'file' && e.value !== v) e.value = v;
  });
  return <input ref={o} {...p} {...(chon ? { defaultChecked: !!checked, value } : value === undefined ? {} : { defaultValue: v })} />;
}
export function OVan({ value, ...p }: Omit<ComponentProps<'textarea'>, 'value'> & { value?: any }) {
  const o = useRef<HTMLTextAreaElement>(null),
    v = value == null ? '' : String(value);
  useLayoutEffect(() => {
    if (!dangGo(o.current!) && o.current!.value !== v) o.current!.value = v;
  });
  return <textarea ref={o} {...p} defaultValue={v} />;
}
/* Hộp chọn: mục đang chọn ghi ở <Muc selected> như trong HTML; không mục nào ghi thì trình duyệt lấy mục đầu */
export function Chon(p: ComponentProps<'select'>) {
  const o = useRef<HTMLSelectElement>(null);
  useLayoutEffect(() => {
    const s = o.current!;
    if (dangGo(s)) return;
    const i = [...s.options].findIndex((x) => x.dataset.chon != null);
    s.selectedIndex = i < 0 ? 0 : i;
  });
  return <select ref={o} {...p} />;
}
export const Muc = ({ selected, ...p }: ComponentProps<'option'>) => <option {...p} data-chon={selected ? '' : undefined} />;

/* Mảnh đổi theo từng phím gõ (dòng số tiền, khung xem trước): chỉ vẽ lại mảnh này, không vẽ lại cả trang */
export function Song({ ve, khi = 'qtr:go' }: { ve: () => ReactNode; khi?: string }) {
  const cu = useRef<ReactNode>(null);
  const lai = useReducer((n: number) => n + 1, 0)[1];
  useLayoutEffect(() => {
    window.addEventListener(khi, lai);
    return () => window.removeEventListener(khi, lai);
  }, [lai, khi]);
  try {
    cu.current = ve();
  } catch (e) {
    console.error(e); /* giá trị đang gõ dở làm khung xem trước tính hỏng: giữ khung cũ, không để trắng trang */
  }
  return <>{cu.current}</>;
}
