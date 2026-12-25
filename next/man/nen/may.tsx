import {
  useLayoutEffect,
  useMemo,
  useReducer,
  useRef,
  type ChangeEvent,
  type FormEvent,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import { flushSync } from 'react-dom';
import { A } from './app';
import { useDuLieu } from './man';

/* Máy trạng thái của một bài đang làm (đề luyện, thi thử): đồng hồ, bài nháp, đang nghe đoạn nào, đang ghi âm... Việc này chạy cả khi không có ai bấm (hết giờ tự nộp),
   nên để ngoài thành phần React: màn chỉ đọc máy mà vẽ và gọi hàm của máy khi bấm.
   ve(): vẽ lại cả bài; nhip(): chỉ vẽ lại mảnh đang nghe (useNhip), kênh 'giay' là đồng hồ, kênh 'go' là mảnh đổi theo chữ đang gõ (nút Kiểm tra, thanh số câu),
   để máy yếu không phải vẽ lại cả đề mỗi giây, mỗi phím */
type Kenh = 'giay' | 'go';
/* Hết giờ trong lúc đang hỏi "nộp luôn hay làm tiếp": đóng hộp hỏi, bài đã tự nộp rồi */
export const dongHoiNop = () => {
  const n = document.querySelector('.dlg [data-dlg="cham"],.dlg [data-dlg="nop"]'),
    x = n && n.closest('.dlg')!.querySelector<HTMLElement>('.dlg-x');
  if (x) x.click();
};
export abstract class May {
  goc: HTMLElement | null = null; /* null: chưa lên màn, hoặc đã rời màn */
  private veLai: (() => void) | null = null;
  private kenh = { giay: new Set<() => void>(), go: new Set<() => void>() };
  ve = () => {
    const f = this.veLai;
    if (f) flushSync(f);
  };
  nhip = (k: Kenh = 'giay') => this.kenh[k].forEach((f) => f());
  nghe(k: Kenh, f: () => void) {
    this.kenh[k].add(f);
    return () => {
      this.kenh[k].delete(f);
    };
  }
  gan(goc: HTMLElement, ve: () => void) {
    this.goc = goc;
    this.veLai = ve;
    this.vao();
  }
  go() {
    if (!this.goc) return;
    this.ra();
    this.goc = null;
    this.veLai = null;
  }
  protected abstract vao(): void;
  protected abstract ra(): void;
  /* Nút, ô nhập nằm trong mảnh dùng chung còn là chuỗi HTML (thanh số câu, câu hỏi của qt.js, chỗ soạn bài nói) */
  bam(b: HTMLElement): void {
    void b;
  }
  goChu(o: HTMLInputElement): void {
    void o;
  }
  phim(e: KeyboardEvent): void {
    void e;
  }
}

/* Gắn máy vào khung của màn: <div {...useMay(M)}> */
export function useMay(M: May) {
  const goc = useRef<HTMLDivElement>(null),
    ve = useDuLieu();
  useLayoutEffect(() => {
    M.gan(goc.current!, ve);
    return () => M.go();
  }, [M, ve]);
  return {
    ref: goc,
    onClick(e: MouseEvent) {
      const b = (e.target as Element).closest('button');
      if (b && !b.disabled && b.getAttribute('aria-disabled') !== 'true' && e.currentTarget.contains(b)) M.bam(b);
    },
    onInput(e: FormEvent) {
      M.goChu(e.target as HTMLInputElement);
    },
    onKeyDown(e: KeyboardEvent) {
      M.phim(e);
    },
  };
}
/* Mảnh vẽ lại theo nhịp của máy mà cả bài không phải vẽ lại */
export function useNhip(M: May, k: Kenh = 'giay') {
  const f = useReducer((n: number) => n + 1, 0)[1] as () => void;
  useLayoutEffect(() => M.nghe(k, f), [M, k, f]);
}
/* Số giây còn lại; thap: từ mấy giây trở xuống thì báo gấp */
export function DongHo({
  M,
  id,
  con,
  thap,
  cls,
  role,
}: {
  M: May;
  id: string;
  con: () => number;
  thap?: (giay: number) => boolean;
  cls?: string;
  role?: string;
}) {
  useNhip(M);
  const n = con();
  return (
    <span className={[cls, thap && thap(n) ? 'low' : ''].filter(Boolean).join(' ') || undefined} id={id} role={role}>
      {A.fmt(n)}
    </span>
  );
}
/* Câu hỏi của qt.js: ruột do qt.js vẽ (điền từ, nối, kéo thả...), React chỉ thay khi chuỗi đổi. lan: đổi số này thì dựng lại từ đầu (Làm lại) */
export function KhungCau({ h, lan, ...x }: { h: string; lan: number } & HTMLAttributes<HTMLDivElement>) {
  const ruot = useMemo(() => ({ __html: h }), [h]);
  return <div key={lan} {...x} dangerouslySetInnerHTML={ruot} />;
}
export type DoiO = ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>;
