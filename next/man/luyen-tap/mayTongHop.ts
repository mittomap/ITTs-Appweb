import { A, type DeLuyen } from '../nen/app';
import { May } from '../nen/may';
import { MayDe, type BaiLam, type Chu } from './may';

/* Đề Tổng hợp: trộn nhiều dạng bài, làm từng phần, không bấm giờ, xem đáp án ngay. Mỗi phần chạy bằng MayDe trên một "đề con" (A.mixPart).
   Máy này lo danh sách phần, chuyển phần, giữ bài và kết quả cả đề. Bài làm nằm ở hồ sơ: S.mix[mã đề] = { p: { phần: bài làm }, fin: đã ghi kết quả } */
export type BaiTongHop = { p: Record<number, BaiLam>; fin?: 1 | 0 };
type LS = { mx?: string; i?: number } | null;
export const daVao = (d?: BaiLam) => !!(d && (d.done || Object.keys(d.picks || {}).length || (d.text || '').trim() || (d.stage || 0) > 0));

export class MayTongHop extends May {
  at: number; /* -1: danh sách phần */
  phan: MayDe | null = null;
  luot = 0; /* mỗi lần mở một phần là một lượt mới */
  readonly B: DeLuyen[];
  private noi = A.loc.hash;
  private hen: ReturnType<typeof setTimeout> | undefined;

  constructor(readonly P: DeLuyen) {
    super();
    this.B = P.blocks!;
    const h = history.state as LS;
    /* Mỗi phần là một mục lịch sử cùng địa chỉ: nút Quay lại của trình duyệt về danh sách phần, tải lại trang ở nguyên phần đang làm */
    this.at = A.PV ? (A.PV.mix != null && this.B[A.PV.mix] ? A.PV.mix : -1) : h && h.mx === P.id && this.B[h.i!] ? h.i! : -1;
    this.moPhan();
  }
  private tui() {
    const s = A.store.get();
    return (s.mix = s.mix || {}) as Record<string, BaiTongHop>;
  }
  bai(): BaiTongHop {
    return this.tui()[this.P.id] || { p: {} };
  }
  st(i: number): BaiLam | undefined {
    return this.bai().p[i];
  }
  xong(i: number) {
    return !!(this.st(i) || {}).done;
  }
  hetPhan() {
    return this.B.every((b, i) => this.xong(i));
  }
  tenKyNang(i: number) {
    return A.skMeta(this.B[i].skill).name;
  }
  /* "phần 2: Đọc email", bỏ "(Part 3)" cho nút gọn */
  nhan(i: number) {
    const so = A.uiTx('mixPartNo', { n: i + 1, tong: this.B.length }).split('/')[0];
    return `${so.charAt(0).toLowerCase() + so.slice(1)}: ${(this.B[i].title || this.tenKyNang(i)).replace(/\s*\([^)]*\)$/, '')}`;
  }
  /* Phần Viết để trống, phần Nói chưa bấm nói câu nào: xong nhưng ghi Bỏ qua */
  boQua(i: number) {
    const B = this.B[i],
      d = this.st(i) || ({} as BaiLam);
    if (B.qs) return !this.diem(i) && !Object.keys(d.picks || {}).length; /* câu tự chấm (Viết) để trống */
    return !(B.stages ? d.said : (d.text || '').trim());
  }
  /* Đúng / tổng số ý máy chấm được của một phần (null: phần tự chấm) */
  diem(i: number) {
    const B = this.B[i];
    const s = B.qs ? A.setPts(B.qs, (this.st(i) || ({} as BaiLam)).picks) : null;
    return s && s.n ? s : null;
  }
  tong() {
    return this.B.reduce(
      (t, b, i) => {
        const s = this.diem(i);
        return s ? { r: t.r + s.r, n: t.n + s.n } : t;
      },
      { r: 0, n: 0 },
    );
  }
  /* Phần chưa xong kế tiếp, hết thì -1 */
  ke() {
    const N = this.B.length;
    for (let k = 1; k <= N; k++) {
      const i = (Math.max(this.at, -1) + k + N) % N;
      if (!this.xong(i)) return i;
    }
    return -1;
  }
  private ghi = () => {
    clearTimeout(this.hen);
    A.store.save();
  };
  private ketThuc() {
    const D = this.bai(),
      P = this.P;
    if (D.fin || !this.hetPhan()) return;
    D.fin = 1;
    const { r, n } = this.tong();
    A.store.addTest({ id: P.id, title: P.title, skill: 'mixed', ...(n ? { score10: Math.round((r / n) * 20) / 2, r, n } : {}) });
  }
  private chuCua(i: number): Chu {
    return {
      doc: () => this.st(i),
      luu: (d) => {
        if (!daVao(d) && !this.st(i)) return;
        const T = this.tui(),
          D = (T[this.P.id] = T[this.P.id] || { p: {} });
        const doi = !!(D.p[i] || {}).done !== !!d.done;
        D.p[i] = d;
        if (doi) this.nhip('go'); /* dãy phần trên thanh đầu bài */
        if (!d.done) D.fin = 0; /* làm lại một phần: xong thì ghi thêm một kết quả cả đề, kết quả cũ giữ trong lịch sử (docs/10 mục 27) */
        clearTimeout(this.hen);
        this.hen = setTimeout(this.ghi, 400);
      },
      xong: () => {
        this.ghi();
        this.ketThuc();
      },
      hoiLai: (lam) => {
        this.hoi('mixRedoPartAsk', 'mixRedoPartText', 'mixRedoPart').then((y) => {
          if (y && this.goc && this.at === i) lam();
        });
      },
    };
  }
  private hoi(ten: string, chu: string, nut: string) {
    const t = (k: string) => A.esc(A.uiTx(k));
    return A.dialog({ title: t(ten), html: `<p class="muted">${t(chu)}</p>`, ok: t(nut), cancel: 'Hủy', cls: 'dlg-sm' });
  }
  private moPhan() {
    this.phan = this.at < 0 ? null : new MayDe(A.mixPart(this.P, this.at), true, this.chuCua(this.at));
    this.luot++;
  }
  private mo(i: number) {
    if (this.phan) {
      this.phan.go();
      this.ghi();
    }
    this.at = i;
    this.moPhan();
    this.ve();
    if (this.goc) scrollTo({ top: 0 });
  }
  private quayLai = () => {
    if (A.loc.hash !== this.noi) return;
    const h = history.state as LS;
    this.mo(h && h.mx === this.P.id && this.B[h.i!] ? h.i! : -1);
  };
  toi(i: number) {
    if (A.PV) return this.mo(i);
    const h = history.state as LS,
      trong = !!(h && h.mx === this.P.id);
    if (i < 0) {
      if (trong) history.back();
      else this.mo(-1);
      return;
    }
    history[trong ? 'replaceState' : 'pushState']({ mx: this.P.id, i }, '');
    this.mo(i);
  }
  lamLaiHet() {
    this.hoi('mixRedoAsk', 'mixRedoText', 'mixRedoAll').then((y) => {
      if (!y) return;
      delete this.tui()[this.P.id];
      this.ghi();
      this.mo(-1);
    });
  }
  protected vao() {
    addEventListener('popstate', this.quayLai);
    addEventListener('pagehide', this.ghi);
  }
  protected ra() {
    removeEventListener('popstate', this.quayLai);
    removeEventListener('pagehide', this.ghi);
    if (this.phan) this.phan.go();
    this.ghi();
  }
}
