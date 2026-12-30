import { A, type CauThi, type DeThi, type DongHoLam } from '../nen/app';
import { May, dongHoiNop } from '../nen/may';
import type { LuotNoi } from '../luyen-tap/may';
import { hetDoan, nhoCho, type NgheDo } from './nghe-do';

/* Máy làm một đề thi thử VSTEP bậc 3-5: Nghe → Đọc → Viết → Nói, đồng hồ từng phần, nghe một lần, nộp phần nào khóa phần đó, tự nộp khi hết giờ.
   Bài đang làm nằm ở localStorage "itts-mock-<mã đề>" (A.mockDraft) nên tải lại trang vẫn còn */
type DoGio = ReturnType<typeof A.tm.blank>;
export type BaiThiVstep = {
  sec: number; /* -1: chưa bắt đầu, 0 đến 3: bốn phần, 4: đã nộp */
  left: number[];
  clk?: DongHoLam[];
  fl: Record<string, 1>;
  pL: Record<number, number>;
  pR: Record<number, number>;
  played: Record<string, 1>;
  cut?: NgheDo; /* đoạn nghe dở: giây đã nghe tới */
  texts: string[];
  tab: number;
  st: number; /* câu Nói đang làm */
  noi?: Record<number, 1>;
  self: { W?: number; S?: number };
  at: string | null;
  rev?: XemLai;
  tm: { L: DoGio; R: DoGio; tab: { R: number[]; W: number[] }; mk: number };
};
export type XemLai = 'L' | 'R' | 'W' | 'S';
export const nua = (x: number) => Math.round(x * 2) / 2;
const demDung = (I: CauThi[], p: Record<number, number>) => I.filter((q, i) => p[i] === q.a).length;

export class MayVstep extends May {
  readonly LI: CauThi[];
  readonly RI: CauThi[];
  readonly S = A.mockSecs();
  readonly KL: string;
  D: BaiThiVstep;
  dangNghe: string | null = null;
  sp: LuotNoi | null = null;
  private run: (() => void) | null = null;
  private KEY: string;

  constructor(readonly T: DeThi) {
    super();
    this.LI = A.mockItems.L(T);
    this.RI = A.mockItems.R(T);
    this.KL = 'm:' + T.id + ':l';
    this.KEY = 'itts-mock-' + T.id;
    const D = (A.mockDraft(T.id) as BaiThiVstep | null) || this.moi();
    D.tm = D.tm || this.moi().tm;
    D.fl = D.fl || {};
    this.D = D;
    /* Khung xem trước của trình soạn: mở thẳng kỹ năng, phần đang soạn */
    const x = A.PV && A.PV.mock;
    if (x && x.id === T.id) this.D = { ...this.moi(), sec: x.sec, tab: x.tab || 0, st: x.st || 0 };
  }
  private moi(): BaiThiVstep {
    return {
      fl: {},
      sec: -1,
      left: this.S.map((s) => s.mins * 60),
      pL: {},
      pR: {},
      played: {},
      texts: ['', ''],
      tab: 0,
      st: 0,
      self: {},
      at: null,
      tm: { L: A.tm.blank(), R: A.tm.blank(), tab: { R: [0, 0, 0, 0], W: [0, 0] }, mk: 0 },
    };
  }
  luu = () => {
    try {
      localStorage.setItem(this.KEY, JSON.stringify(this.D));
    } catch (e) {
      /* bộ nhớ trình duyệt đầy: thôi */
    }
  };
  get daNop() {
    return this.D.sec === 4;
  }
  gk(i: number) {
    return 'm|' + this.T.id + '|' + i;
  }
  /* Số giây đã dùng của một phần; cộng dồn thời gian cho bài đọc, bài viết đang mở */
  daDung(s: number) {
    return this.S[s].mins * 60 - this.D.left[s];
  }
  private tinhGio() {
    const { D } = this,
      s = D.sec;
    if (s !== 1 && s !== 2) return;
    const e = this.daDung(s),
      B = D.tm.tab[s === 1 ? 'R' : 'W'],
      t = D.tab || 0;
    B[t] = (B[t] || 0) + Math.max(0, e - (D.tm.mk || 0));
    D.tm.mk = e;
    if (s === 1) A.tm.mark(D.tm.R, e);
  }
  private dung() {
    A.ghi.stop();
    if (this.run) this.run();
    this.run = null;
    A.tts.stop();
    this.dangNghe = null;
    this.thoiNoi();
  }
  private thoiNoi() {
    if (this.sp && this.sp.t) clearInterval(this.sp.t);
    this.sp = null;
  }
  protected vao() {
    this.chayGio();
  }
  protected ra() {
    this.dung();
    this.luu();
  }

  /* ---------- Điểm ---------- */
  dungL() {
    return demDung(this.LI, this.D.pL);
  }
  dungR() {
    return demDung(this.RI, this.D.pR);
  }
  diemL() {
    return nua((this.dungL() / Math.max(1, this.LI.length)) * 10);
  }
  diemR() {
    return nua((this.dungR() / Math.max(1, this.RI.length)) * 10);
  }
  /* Điểm tổng: có khi đã tự chấm Viết, Nói */
  diemTong() {
    const { W, S } = this.D.self;
    return W != null && S != null ? nua((this.diemL() + this.diemR() + W + S) / 4) : null;
  }
  soLam() {
    return Object.keys(this.D.pL).length + Object.keys(this.D.pR).length;
  }

  /* ---------- Đồng hồ, chuyển phần ---------- */
  private chayGio() {
    if (this.run) this.run();
    this.run = null;
    const { D } = this,
      s = D.sec;
    if (s < 0 || s > 2) return;
    D.clk = D.clk || [];
    if (!D.clk[s]) D.clk[s] = A.clk.make(D.left[s]);
    else if (A.clk.resume(D.clk[s])) A.clk.warn(this.KEY);
    D.left[s] = A.clk.secs(D.clk[s]);
    this.luu();
    const het = () => {
      D.left[s] = 0;
      A.toast('Hết giờ phần ' + this.S[s].name + ', bài đã được nộp.');
      dongHoiNop();
      this.sangPhan();
    };
    if (D.left[s] <= 0) return het();
    this.nhip();
    this.run = A.clk.run(D.clk[s], {
      save: this.luu,
      end: het,
      flag: () => A.clk.warn(this.KEY),
      tick: (L) => {
        D.left[s] = L;
        this.nhip();
      },
    });
  }
  /* Xem lại sau khi nộp: đổi phần thì ở nguyên chỗ xem lại, không văng về bảng điểm đầu trang */
  private veDau() {
    this.ve();
    if (this.daNop && A.rl.dauPhan()) return;
    scrollTo({ top: 0 });
  }
  batDau = () => {
    this.D.sec = 0;
    this.D.tab = 0;
    this.luu();
    this.veDau();
    this.chayGio();
  };
  private sangPhan() {
    const { D } = this;
    this.dung();
    this.tinhGio();
    D.sec++;
    D.tab = 0;
    D.tm.mk = 0;
    if (D.sec === 4) this.ketThuc();
    this.luu();
    this.veDau();
    this.chayGio();
  }
  /* Hỏi trước khi nộp một phần; trả lời xong mà hết giờ đã tự sang phần khác thì thôi */
  private hoi(p: Promise<boolean>) {
    const s = this.D.sec;
    p.then((v) => {
      if (v && this.goc && this.D.sec === s) this.sangPhan();
    });
  }
  nopPhan = () => {
    const { D, T } = this;
    if (D.sec === 2)
      return this.hoi(
        A.hoiNop(
          'Viết',
          T.W!.map((w, i) => ({ w, n: A.words(D.texts[i]) }))
            .filter((x) => x.n < x.w.min)
            .map((x) => A.uiTx('nopViet', { ten: x.w.task, n: x.n, min: x.w.min })),
        ),
      );
    const p = D.sec ? D.pR : D.pL,
      trong = (D.sec ? this.RI : this.LI).map((q, i) => (i in p ? 0 : i + 1)).filter(Boolean);
    if (trong.length) this.hoi(A.hoiTrong(trong, A.uiTx('lsTrongNop')));
    else this.sangPhan();
  };
  private ketThuc() {
    const { D, T, LI, RI } = this,
      S = A.store,
      lam = this.soLam();
    D.at = new Date().toISOString();
    D.rev = 'L';
    S.addTest({
      id: T.id,
      title: 'Thi thử · ' + T.title + ' (Nghe + Đọc)',
      skill: 'mock',
      att: D.at,
      score10: nua((this.diemL() + this.diemR()) / 2),
      ...(lam * 2 < LI.length + RI.length ? { phan: 1 } : {}) /* chưa làm tới nửa đề, cùng luật với đề luyện */,
      flags: A.clk.sum(D.clk),
    });
    if (lam) S.markDay(); /* nộp trắng không giữ chuỗi */
    /* Sổ câu sai của Thi thử: câu để trống không vào sổ (cùng luật với buổi học, đề luyện) */
    if (!A.wbook) return;
    const W = A.wbook,
      base = { src: T.id, src_t: T.title, src_o: A.MOCKS.indexOf(T) };
    const ghi = (I: CauThi[], p: Record<number, number>, k: 'L' | 'R', them: (q: CauThi, i: number) => object) =>
      I.forEach((q, i) => {
        if (p[i] == null) return;
        W.note('m', `${T.id}:${k}${i}`, p[i] === q.a, () => ({ q: q.q, opts: q.opts, a: q.a, u: q.opts[p[i]], ex: q.ex, qn: i + 1, ...them(q, i), ...base }));
      });
    ghi(LI, D.pL, 'L', (q, i) => ({ au: q.audio || this.loi(q.g!), sk: 'Nghe', ty: 'Part ' + q.part, o: i }));
    ghi(RI, D.pR, 'R', (q, i) => ({ ctx: { k: 'mr', id: T.id, pass: q.pass }, sk: 'Đọc', ty: 'Passage ' + (q.pass! + 1), o: 100 + i }));
    W.save();
  }
  lamLai = () => {
    this.dung();
    this.D = this.moi();
    this.luu();
    this.veDau();
  };
  /* Tự chấm Viết, Nói xong: điểm ở Tiến độ, lịch sử theo đúng điểm tổng đang hiện ở màn kết quả */
  tuCham(k: 'W' | 'S', v: string) {
    const { D, T } = this;
    D.self[k] = v === '' ? undefined : +v;
    const t = A.store.get().tests.find((x) => x.id === T.id && x.att && x.att === D.at),
      all = this.diemTong();
    if (t) {
      t.score10 = all != null ? all : nua((this.diemL() + this.diemR()) / 2);
      t.title = 'Thi thử · ' + T.title + (all != null ? '' : ' (Nghe + Đọc)');
    }
    this.luu();
    this.ve();
  }

  /* ---------- Làm bài ---------- */
  chon(k: 'L' | 'R', i: number, v: number) {
    const { D } = this,
      s = k === 'L' ? 0 : 1,
      p = k === 'L' ? D.pL : D.pR;
    if (D.sec !== s) return;
    A.tm.pick(D.tm[k], i, v, p[i], this.daDung(s));
    p[i] = v;
    this.luu();
    this.ve();
  }
  danhDau(ma: string) {
    const { fl } = this.D;
    if (fl[ma]) delete fl[ma];
    else fl[ma] = 1;
    this.luu();
    this.ve();
  }
  moTab(i: number) {
    if (!this.daNop) this.tinhGio();
    this.D.tab = i;
    this.luu();
    this.veDau();
  }
  xemLai(k: XemLai) {
    this.D.rev = k;
    this.D.tab = 0;
    this.luu();
    this.ve();
  }
  viet(t: string) {
    this.D.texts[this.D.tab || 0] = t;
    this.luu();
    this.ve();
  }
  /* Đoạn nghe theo mã: "p1-<câu>", "p2-<bài>", "p3-<bài>": file ghi âm hoặc lời cho máy đọc */
  loi(g: string): string {
    const [p, i] = g.split('-'),
      L = this.T.L!;
    return p === 'p1' ? L.p1[+i][0] : (p === 'p2' ? L.p2 : L.p3)[+i].audio;
  }
  /* Lời thoại để xem sau khi nộp. Đoạn chưa có lời thoại thì chỉ có câu chứa đáp án (ev) */
  thoai(g: string): string {
    const [p, i] = g.split('-'),
      L = this.T.L!;
    return A.qt.scriptOf(p === 'p1' ? this.LI.find((q) => q.g === g)! : (p === 'p2' ? L.p2 : L.p3)[+i]);
  }
  /* Đoạn nghe dở (tải lại trang, rời trang, mất mạng giữa chừng): bấm là nghe tiếp */
  ngheDo(g: string) {
    return !this.daNop && this.dangNghe !== g && !!this.D.cut && g in this.D.cut;
  }
  phat(g: string) {
    const { D } = this,
      tu = this.ngheDo(g) ? D.cut![g] : null;
    if (this.dangNghe === g) {
      A.tts.stop();
      this.dangNghe = null;
    } else if (!D.played[g] || tu != null || this.daNop) {
      A.tts.stop();
      const thi = !this.daNop,
        cut = (D.cut = D.cut || {});
      const xong = () => {
        this.dangNghe = null;
        if (thi) {
          if (hetDoan(cut, g, !!A.tts.failed)) delete D.played[g];
          this.luu();
        }
        this.ve();
      };
      if (A.tts.play(this.loi(g), xong, A.tts.EXAM)) {
        this.dangNghe = g;
        if (thi) {
          D.played[g] = 1;
          nhoCho(cut, g, tu, () => this.dangNghe === g, this.luu);
        }
        this.luu();
      } else A.toast('Trình duyệt này chưa hỗ trợ đọc to.');
    }
    this.ve();
  }

  /* ---------- Phần Nói ---------- */
  noi = () => {
    const s = this.T.S![this.D.st],
      sp = this.sp;
    if (!sp) return this.luot(s.prep ? 'prep' : 'speak', s.prep || s.lim);
    if (sp.phase !== 'speak') return this.luot('speak', s.lim);
    clearInterval(sp.t);
    this.het({ phase: 'end', time: sp.time, cut: 1 });
  };
  private luot(phase: 'prep' | 'speak', giay: number) {
    const { D } = this;
    this.thoiNoi();
    if (phase === 'speak') {
      (D.noi = D.noi || {})[D.st] = 1;
      this.luu();
      A.ghi.start(this.gk(D.st));
    } else A.ghi.stop();
    const sp: LuotNoi = { phase, time: giay };
    sp.t = setInterval(() => {
      sp.time--;
      if (sp.time > 0) return this.nhip();
      clearInterval(sp.t);
      if (phase === 'prep') this.luot('speak', this.T.S![D.st].lim);
      else this.het({ phase: 'end', time: 0 });
    }, 1000);
    this.sp = sp;
    this.ve();
  }
  private het(sp: LuotNoi) {
    this.sp = sp;
    A.ghi.stop(() => this.goc && this.ve());
    this.ve();
  }
  cauNoiSau = () => {
    const { D } = this,
      S = this.T.S!;
    if (D.st < S.length - 1) {
      A.ghi.stop();
      this.thoiNoi();
      D.st++;
      this.luu();
      return this.ve();
    }
    const con = S.filter((x, i) => !(D.noi || {})[i]).length;
    if (this.sp && this.sp.phase === 'speak') this.noi();
    this.hoi(A.hoiNop('Nói', con ? [A.uiTx('nopNoi', { n: con })] : []));
  };

  /* Thanh số câu (A.rl.nav): tới đúng phần chứa câu đó */
  bam(b: HTMLElement) {
    const d = b.dataset,
      { D } = this;
    if (d.lgo != null) {
      D.tab = this.LI[+d.lgo].part! - 1;
      this.ve();
      A.rl.jump(this.goc!.querySelector('[data-rlwrap]'), d.lgo);
    } else if (d.rgo != null) {
      const p = this.RI[+d.rgo].pass!;
      if (p !== (D.tab || 0)) this.tinhGio();
      D.tab = p;
      this.ve();
      A.rl.jump(this.goc!.querySelector('[data-rlwrap]'), d.rgo);
    }
  }
}
