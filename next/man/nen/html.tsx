import { createElement, memo, type CSSProperties, type ReactNode } from 'react';

/* Mảnh giao diện chung chưa viết lại (icon, bé, thanh chia trang...) vẫn trả về chuỗi HTML từ src/js. Đổi chuỗi đó thành phần tử React thật,
   không bọc thêm thẻ nào nên CSS và bộ kiểm như cũ. Chỉ dùng cho chuỗi do app tự dựng (đã A.esc), không đưa chữ người dùng gõ vào đây. */
const TEN: Record<string, string> = {
  class: 'className',
  for: 'htmlFor',
  tabindex: 'tabIndex',
  readonly: 'readOnly',
  maxlength: 'maxLength',
  autocomplete: 'autoComplete',
  colspan: 'colSpan',
  rowspan: 'rowSpan',
};
const CO = /^(disabled|hidden|checked|selected|readonly|open)$/;
const kieu = (s: string) =>
  Object.fromEntries(
    s
      .split(';')
      .map((x) => x.trim())
      .filter(Boolean)
      .map((x) => {
        const i = x.indexOf(':'),
          k = x.slice(0, i).trim();
        return [k.startsWith('--') ? k : k.replace(/-(\w)/g, (_, c: string) => c.toUpperCase()), x.slice(i + 1).trim()];
      }),
  ) as CSSProperties;
const doi = (n: Node, i: number): ReactNode => {
  if (n.nodeType === 3) return n.nodeValue;
  if (n.nodeType !== 1) return null;
  const e = n as Element,
    p: Record<string, unknown> = { key: i };
  for (const a of e.attributes) {
    if (a.name === 'style') p.style = kieu(a.value);
    else
      p[TEN[a.name] || (/^(aria|data)-/.test(a.name) ? a.name : a.name.replace(/-(\w)/g, (_, c: string) => c.toUpperCase()))] = CO.test(a.name)
        ? true
        : a.value;
  }
  const con = [...e.childNodes].map(doi);
  return createElement(e.namespaceURI === 'http://www.w3.org/2000/svg' ? e.nodeName : e.nodeName.toLowerCase(), p, ...(con.length ? [con] : []));
};
const NHO = new Map<string, ReactNode[]>(); /* icon, hình bé lặp lại rất nhiều lần */
const doc = (h: string) => {
  let r = NHO.get(h);
  if (r) return r;
  const t = document.createElement('template');
  t.innerHTML = h;
  r = [...t.content.childNodes].map(doi);
  if (NHO.size > 300) NHO.clear();
  NHO.set(h, r);
  return r;
};
export const Html = memo(function Html({ h }: { h: string }) {
  return <>{h ? doc(h) : null}</>;
});
