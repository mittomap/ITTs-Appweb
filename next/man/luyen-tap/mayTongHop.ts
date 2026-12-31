import { A, type DeLuyen, type DongHoLam } from '../nen/app';
import { May, dongHoiNop } from '../nen/may';
import { MayDe, type BaiLam, type Chu } from './may';

/* Đề Tổng hợp: trộn nhiều dạng bài, làm từng phần. Không bấm giờ: xem đáp án ngay. Có bấm giờ (gio): một đồng hồ cho cả đề, xong phần nào khóa phần đó, xong cả đề hoặc hết giờ mới xem đáp án. Mỗi phần chạy bằng MayDe trên một "đề con" (A.mixPart).
   Máy này lo danh sách phần, chuyển phần, giữ bài và kết quả cả đề. Bài làm nằm ở hồ sơ: S.mix[mã đề] = { p: { phần: bài làm }, fin: đã ghi kết quả }.
   Có bấm giờ thì bài đang làm chỉ nằm trong tab (sessionStorage, như đề một kỹ năng), xong mới chép vào hồ sơ rồi sang màn kết quả của cách không bấm giờ */
export type BaiTongHop = { p: Record<number, BaiLam>; fin?: 1 | 0 };
type LS = { mx?: string; i?: number } | null;
export const daVao = (d?: BaiLam) => !!(d && (d.done || Object.keys(d.picks || {}).length || (d.text || '').trim() || (d.stage || 0) > 0));

export class MayTongHop extends May {
  at: number; /* -1: danh sách phần */
  phan: MayDe | null = null;
  luot = 0; /* mỗi lần mở một phần là một lượt mới */
  readonly B: DeLuyen[];
  readonly dongHo: boolean; /* phần Nói đã có đồng hồ từng câu: không thêm đồng hồ cả đề */
  started: boolean;
  left: number;
  clk: DongHoLam | null = null;
  private tam: BaiTongHop = { p: {} };
  private DK: string;
  private run: (() => void) | null = null;
  private dangNop = false;
  private noi = A.loc.hash;
  private hen: ReturnType<typeof setTimeout> | undefined;

  constructor(
    readonly P: DeLuyen,
    readonly gio = false,
  ) {
    super();
    this.B = P.blocks!;
    this.DK = 'itts-exam-' + P.id;
    this.left = P.mins * 60;
    this.dongHo = gio && !this.B.every((b) => b.skill === 'speaking');
    if (gio)
      try {
        const D = JSON.parse(sessionStorage.getItem(this.DK) || 'null');
        if (D && D.p) {
          this.tam = { p: D.p };
          this.clk = D.clk || null;
        }
      } catch (e) {
        /* nháp hỏng: làm từ đầu */
      }
    this.started = !this.dongHo || !!this.clk;
    const h = this.started ? (history.state as LS) : null;
    /* Mỗi phần là một mục lịch sử cùng địa chỉ: nút Quay lại của trình duyệt về danh sách phần, tải lại trang ở nguyên phần đang làm */
    this.at = A.PV ? (A.PV.mix != null && this.B[A.PV.mix] ? A.PV.mix : -1) : h && h.mx === P.id && this.B[h.i!] ? h.i! : -1;
    this.moPhan();
  }
  private tui() {
    const s = A.store.get();
    return (s.mix = s.mix || {}) as Record<string, BaiTongHop>;
  }
  bai(): BaiTongHop {
    return this.gio ? this.tam : this.tui()[this.P.id] || { p: {} };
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
  /* Đang làm dở (có bấm giờ thì chỉ tính bài trong tab) */
  dangDo() {
    return this.gio ? Object.values(this.tam.p).some(daVao) : A.mixState(this.P).on;
  }
  private ghi = () => {
    clearTimeout(this.hen);
    if (!this.gio) return A.store.save();
    if (this.tam.fin || (!this.clk && !Object.keys(this.tam.p).length)) return;
    try {
      sessionStorage.setItem(this.DK, JSON.stringify({ p: this.tam.p, clk: this.clk }));
    } catch (e) {
      /* bộ nhớ trình duyệt đầy: thôi */
    }
  };
  /* ---------- Đồng hồ cả đề ---------- */
  private chayGio() {
    if (!this.dongHo || !this.started || this.tam.fin) return;
    if (this.run) this.run();
    this.run = null;
    if (!this.clk) this.clk = A.clk.make(this.left);
    else if (A.clk.resume(this.clk)) A.clk.warn(this.DK);
    this.left = A.clk.secs(this.clk);
    this.ghi();
    if (this.left <= 0) return this.hetGio();
    this.nhip();
    this.run = A.clk.run(this.clk, {
      save: () => this.ghi(),
      end: () => {
        this.left = 0;
        this.hetGio();
      },
      flag: () => A.clk.warn(this.DK),
      tick: (L) => {
        this.left = L;
        this.nhip();
      },
    });
  }
  batDau = () => {
    this.started = true;
    this.ve();
    scrollTo({ top: 0 });
    this.chayGio();
  };
  /* Hết giờ: phần nào chưa xong thì nộp như đang có */
  private hetGio() {
    this.dangNop = true;
    this.B.forEach((b, i) => {
      if (this.xong(i)) return;
      (i === this.at && this.phan ? this.phan : new MayDe(A.mixPart(this.P, i), false, this.chuCua(i))).nopLuon();
    });
    this.dangNop = false;
    dongHoiNop();
    A.toast('Hết giờ, bài đã được nộp.');
    this.ketThuc();
  }
  /* Hộp thoại vừa đóng còn một mục đệm trên lịch sử (dialog.js): đợi gỡ xong mới đổi trang */
  private sauHop(lam: () => void, lan = 0) {
    setTimeout(() => {
      if (lan < 25 && history.state && (history.state as { ov?: 1 }).ov) this.sauHop(lam, lan + 1);
      else lam();
    }, 40);
  }
  /* Xong đề có bấm giờ: chép bài vào hồ sơ, mở màn kết quả. Đang ở một phần thì lùi về mục đầu của đề trước, để nút Quay lại không rơi vào phần cũ */
  private chepVaoHoSo() {
    if (this.run) this.run();
    this.run = null;
    this.tui()[this.P.id] = { p: this.tam.p, fin: 1 };
    sessionStorage.removeItem(this.DK);
    A.store.save();
    const den = A.url.exam(this.P.id, true),
      thay = () => {
        history.replaceState(null, '');
        A.loc.replace(den);
      };
    this.sauHop(() => {
      if (!this.goc) return;
      const h = history.state as LS;
      if (!(h && h.mx === this.P.id)) return thay();
      removeEventListener('popstate', this.quayLai);
      addEventListener('popstate', () => setTimeout(thay, 0), { once: true });
      history.back();
    });
  }
  private ketThuc() {
    const D = this.bai(),
      P = this.P;
    if (D.fin || !this.hetPhan()) return;
    D.fin = 1;
    const { r, n } = this.tong(),
      soCau = this.B.reduce((t, b) => t + (b.qs || []).length, 0),
      soLam = this.B.reduce((t, b, i) => t + Object.keys((this.st(i) || ({} as BaiLam)).picks || {}).length, 0),
      trang = this.gio && !soLam && !this.B.some((b, i) => !b.qs && !this.boQua(i)); /* hết giờ mà chưa làm gì: không có điểm, như đề một kỹ năng (may.ts) */
    A.store.addTest({
      id: P.id,
      title: P.title + (this.gio ? ' (có bấm giờ)' : ''),
      skill: 'mixed',
      ...(trang ? { trang: 1 } : n ? { score10: Math.round((r / n) * 20) / 2, r, n } : {}),
      ...(this.gio && !trang && soLam * 2 < soCau ? { phan: 1 } : {}),
      ...(this.gio ? { flags: A.clk.sum([this.clk]) } : {}),
    });
    if (this.gio) this.chepVaoHoSo();
  }
  private chuCua(i: number): Chu {
    return {
      doc: () => this.st(i),
      luu: (d) => {
        if (!daVao(d) && !this.st(i)) return;
        const T = this.gio ? { [this.P.id]: this.tam } : this.tui(),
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
        if (this.dangNop) return;
        if (this.gio && !this.hetPhan()) return this.sauHop(() => this.goc && this.at === i && this.toi(this.ke()));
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
    this.phan = this.at < 0 ? null : new MayDe(A.mixPart(this.P, this.at), !this.gio, this.chuCua(this.at));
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
    if (this.gio && i >= 0 && this.xong(i)) return void A.toast(A.uiTx('mixGioPhan'));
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
    A.chonGio(this.P.id, {
      lai: () => {
        delete this.tui()[this.P.id];
        this.ghi();
        this.mo(-1);
      },
    });
  }
  protected vao() {
    addEventListener('popstate', this.quayLai);
    addEventListener('pagehide', this.ghi);
    this.chayGio();
  }
  protected ra() {
    removeEventListener('popstate', this.quayLai);
    removeEventListener('pagehide', this.ghi);
    if (this.run) this.run();
    this.run = null;
    if (this.phan) this.phan.go();
    this.ghi();
  }
}
