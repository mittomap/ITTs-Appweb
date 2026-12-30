import { Component, createContext, useCallback, useContext, useLayoutEffect, useReducer, useRef, useState, type ReactNode } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { A, type Man } from './app';

/* Nối màn React vào bảng đường dẫn của app (src/js/app.js). app.js gọi A.views.<tên>(tham số), nhận { title, crumb, guard... } rồi mount() vào #view.
   - Mỗi lần vào màn là một gốc React mới, rời màn thì gỡ: việc gì cần còn khi quay lại thì lưu ở A.store hoặc sessionStorage, không để trong useState.
   - re(): app báo dữ liệu chung vừa đổi (A.rerenderView: mua xong, đồng bộ, đổi bé, bấm Xem thêm), màn vẽ lại, giữ nguyên trạng thái đang làm. */
/* full: màn chiếm cả trang, không có khung app (đang làm đề, đang thi). bare: thanh trên chỉ có logo, không menu (nhập mã voucher) */
export type Mo = { title: string; crumb?: [string, string]; edit?: () => string; path?: () => string; full?: boolean; bare?: boolean; none?: boolean; than: ReactNode };
const vung = () => (document.getElementById('full') || document.getElementById('view'))!;
let chan: string | null = null; /* câu hỏi trước khi rời màn đang mở */

export function dangKy(ten: string, mo: (...x: (string | undefined)[]) => Mo | (() => unknown) | null) {
  A.views[ten] = (...x) => {
    const m = mo(...x);
    if (!m) return A.views.notFound();
    if (typeof m === 'function') return m(); /* chuyển sang màn khác */
    let goc: Root | null = null,
      lan = 0;
    const ve = () => {
      const g = goc;
      if (g)
        flushSync(() =>
          g.render(
            <Tuoi lan={++lan}>
              <ChanLoi>{m.than}</ChanLoi>
            </Tuoi>,
          ),
        );
    };
    const man: Man = {
      title: m.title,
      crumb: m.crumb,
      edit: m.edit,
      ...(m.path ? { path: m.path } : {}),
      ...(m.full ? { full: true } : {}),
      ...(m.bare ? { bare: true } : {}),
      ...(m.none ? { none: true } : {}),
      guard: () => chan,
      re: ve,
      mount(o) {
        chan = null;
        goc = createRoot(o || vung());
        ve();
        window.addEventListener('buddy:change', ve);
      },
      unmount() {
        window.removeEventListener('buddy:change', ve);
        if (goc) goc.unmount();
        goc = null;
        chan = null;
      },
    };
    return man;
  };
}
/* m.than là cùng một phần tử giữa các lần vẽ nên React bỏ qua nó; các màn nghe số lần này để vẽ lại theo dữ liệu chung */
const LanVe = createContext(0);
function Tuoi({ lan, children }: { lan: number; children: ReactNode }) {
  return <LanVe.Provider value={lan}>{children}</LanVe.Provider>;
}

/* Màn vẽ hỏng (mã sai, tiện ích dịch trang sửa chữ trên màn): hiện thẻ có nút mở lại, không để trang trắng */
class ChanLoi extends Component<{ children: ReactNode }, { hong: boolean }> {
  state = { hong: false };
  static getDerivedStateFromError() {
    return { hong: true };
  }
  componentDidCatch(e: unknown) {
    chan = null;
    setTimeout(() => {
      throw e;
    }, 0);
  } /* ném lại để bộ kiểm và chỗ thu lỗi của trang thấy */
  render() {
    return this.state.hong ? (
      <section className="card pad empty">
        <p className="muted">{A.uiTx('manLoi')}</p>
        <button className="btn b-r" onClick={() => A.reroute()}>
          {A.uiTx('lessonLoadRetry')}
        </button>
      </section>
    ) : (
      this.props.children
    );
  }
}

/* Dữ liệu chung (A.store...) không tự báo cho React. Màn và mảnh nào đọc nó thì gọi useDuLieu(); tự sửa dữ liệu xong thì gọi hàm trả về */
export function useDuLieu() {
  useContext(LanVe);
  return useReducer((n: number) => n + 1, 0)[1] as () => void;
}
/* Đang làm dở: rời màn thì hỏi câu này trước. null: cho đi luôn */
export function useChan(cau: string | null) {
  useLayoutEffect(() => {
    chan = cau;
    return () => {
      chan = null;
    };
  }, [cau]);
}
/* Nghe click, change nổi lên từ cả màn: dành cho mảnh còn là chuỗi HTML (<Html>) và ô nhập chỉ lưu khi rời ô (React gọi onChange ở từng phím) */
export function useNghe(loai: 'click' | 'change' | 'input', fn: (e: Event) => void) {
  const nay = useRef(fn);
  useLayoutEffect(() => {
    nay.current = fn;
  });
  useLayoutEffect(() => {
    const v = vung(),
      nghe = (e: Event) => nay.current(e);
    v.addEventListener(loai, nghe);
    return () => v.removeEventListener(loai, nghe);
  }, [loai]);
}
/* Bấm lọc, đổi tab: vẽ lại mà trang không nhảy */
export function useGiuCho() {
  return useCallback((nut: Element, doi: () => void) => A.giuCho(nut, () => flushSync(doi)), []);
}
/* Lưới thẻ có nút Xem thêm: mỗi lần hiện ít nhất DISPLAY.perGrid thẻ và luôn tròn hàng, dù màn đang xếp mấy cột (2 cột: 20, 3 cột: 21, 5 cột: 20) */
export function useLuoi<E extends HTMLElement>() {
  const ref = useRef<E>(null),
    [cot, datCot] = useState(4);
  const dem = () => {
    if (ref.current) datCot(getComputedStyle(ref.current).gridTemplateColumns.split(' ').length);
  };
  useLayoutEffect(dem);
  useLayoutEffect(() => {
    addEventListener('resize', dem);
    return () => removeEventListener('resize', dem);
  }, []);
  return { ref, per: cot * Math.ceil(A.pagerLuoi() / cot) };
}
/* Vừa đổi dữ liệu chung bằng một nút nằm trong mảnh con: cả màn và số trên khung cùng vẽ lại, nút đứng yên */
export const veLai = (nut: Element | null) => A.giuCho(nut, () => A.rerenderView());
export const di = (khoa: string) => {
  if (A.loc.hash !== khoa) A.loc.hash = khoa;
};
/* Làm được một câu, một bài: tính vào chuỗi ngày học, số trên thanh trên đổi theo */
export const tinhNgayHoc = () => {
  A.store.markDay();
  setTimeout(() => A.veKhung(), 0);
};
