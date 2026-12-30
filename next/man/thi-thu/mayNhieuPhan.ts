import { A, type CauPhan, type CauQT, type DeThi, type DongHoLam, type LamQT, type PhanThi } from '../nen/app';
import { May, dongHoiNop } from '../nen/may';

/* Máy làm một đề nhiều phần: A2 (Đọc → Nghe → Viết), APTIS (Core → Đọc → Nghe → Viết → Nói), TOEIC (Nghe → Đọc).
   Đánh số câu, chấm, tự phát câu kế: A.mockBuild (views/mock-a2.js), A.mockSets (views/mock-sets.js) */
export type TraLoi = number | string | LamQT;
export type BaiThiNhieuPhan = {
  sec: number; /* -1: chưa bắt đầu; bằng số kỹ năng: đã nộp */
  left: number[];
  clk?: DongHoLam[];
  ans: Record<string, TraLoi>[];
  fl: Record<string, 1>;
  played: Record<string, number>;
  cut?: Record<string, number>; /* file nghe đang chạy thì rời trang: giây đã nghe tới */
  wb: string[];
  wt: string[];
  tab: number;
  rev: number;
};
export const TEN: Record<string, string> = { core: 'Core', reading: 'Đọc', listening: 'Nghe', writing: 'Viết', speaking: 'Nói' };
const cong = <T,>(L: T[], f: (x: T) => number) => L.reduce((t, x) => t + f(x), 0);
/* Một câu chiếm mấy số thứ tự (dạng nhiều ý) */
export const soY = (q: CauPhan) => q.w || 1;
export const soCau = (q: CauPhan) => (q.m && q.m > +q.n ? q.n + '–' + q.m : String(q.n));

export class MayNhieuPhan extends May {
  readonly SX: PhanThi[];
  readonly luotNghe: number;
  readonly nhanDe: string; /* "APTIS B1", "A2", "TOEIC" */
  readonly coCau: number[]; /* các kỹ năng chấm tự động */
  D: BaiThiNhieuPhan;
  dangNghe: string | null = null;
  spk: { id: string; phase: 'prep' | 'speak'; time: number; t?: ReturnType<typeof setInterval> } | null = null;
  readonly au: { off?: boolean; t?: unknown; left?: number; name?: string; go?: (() => void) | null; paint: () => void } = { paint: () => this.nhip() };
  private run: (() => void) | null = null;
  private KEY: string;

  constructor(readonly T: DeThi) {
    super();
    const SX = (this.SX = A.mockBuild(T));
    this.KEY = 'itts-mock-' + T.id;
    this.luotNghe = (SX.find((s) => s.k === 'listening') || {}).plays || 2;
    const ky = A.examOf(T);
    this.nhanDe = ky === 'TOEIC' ? 'TOEIC' : T.src === 'olms' ? ky : (ky === 'APTIS' ? 'APTIS ' : '') + (T.level || 'A2');
    this.coCau = SX.map((x, i) => i).filter((i) => SX[i].qs.length);
    const D = A.mockDraft(T.id, SX.length) as BaiThiNhieuPhan | null;
    this.D = D && Array.isArray(D.ans) ? D : this.moi();
    this.D.fl = this.D.fl || {};
    /* Khung xem trước của trình soạn: mở thẳng kỹ năng, phần đang soạn */
    const x = A.PV && A.PV.mock;
    if (x && x.id === T.id) this.D = { ...this.moi(), sec: x.sec, tab: x.tab || 0 };
    /* Mở lại bài đang làm: bản ghi âm chỉ sống trong lần mở trang trước, đồng hồ nói đang chạy thì về đầu */
    this.D.ans.forEach((a) =>
      Object.values(a || {}).forEach((v) => {
        if (!v || typeof v !== 'object') return;
        delete v.url;
        v.playing = false;
        if (v.ph && v.ph !== 'end') v.ph = '';
      }),
    );
  }
  private moi(): BaiThiNhieuPhan {
    return { fl: {}, sec: -1, left: this.SX.map((s) => s.mins * 60), ans: this.SX.map(() => ({})), played: {}, wb: [], wt: [], tab: 0, rev: 0 };
  }
  luu = () => {
    try {
      localStorage.setItem(this.KEY, JSON.stringify(this.D));
    } catch (e) {
      /* bộ nhớ trình duyệt đầy: thôi */
    }
  };
  get daNop() {
    return this.D.sec >= this.SX.length;
  }
  gk(id: string) {
    return 'a|' + this.T.id + '|' + id;
  }
  private dung() {
    A.ghi.stop();
    if (this.run) this.run();
    this.run = null;
    A.mockSets.clear(this.au);
    A.tts.stop();
    this.dangNghe = null;
    this.thoiNoi();
    A.qt.stop();
  }
  private thoiNoi() {
    if (this.spk && this.spk.t) clearInterval(this.spk.t);
    this.spk = null;
  }
  protected vao() {
    this.chayGio();
  }
  protected ra() {
    this.dung();
    this.luu();
  }

  /* ---------- Chấm: luôn theo ý như đề thật, không theo công tắc Chấm từng phần ---------- */
  tra(si: number, q: CauPhan) {
    return this.D.ans[si][q.n];
  }
  dung1(q: CauPhan, v: TraLoi | undefined): boolean {
    if (q.kind === 'qt') return !!v && A.qt.grade(q.Q!, v);
    if (v == null || v === '') return false;
    return q.kind === 'fl' ? A.mockFill(v as string, q.ans!) : v === q.a;
  }
  /* số ý đúng, số ý đã trả lời của một câu */
  duoc(si: number, q: CauPhan): number {
    const v = this.tra(si, q);
    return q.kind === 'qt' ? A.qt.raw(q.Q!, v || null).r : this.dung1(q, v) ? soY(q) : 0;
  }
  daLam(si: number, q: CauPhan): number {
    const v = this.tra(si, q);
    return q.kind === 'qt' ? A.qt.filled(q.Q!, v) : v != null && v !== '' ? 1 : 0;
  }
  tong(si: number) {
    return cong(this.SX[si].qs, soY);
  }
  diem(si: number) {
    return cong(this.SX[si].qs, (q) => this.duoc(si, q));
  }
  soLam(si: number, L = this.SX[si].qs) {
    return cong(L, (q) => this.daLam(si, q));
  }
  caDe() {
    const { coCau } = this;
    return { ok: cong(coCau, (i) => this.diem(i)), all: cong(coCau, (i) => this.tong(i)), lam: cong(coCau, (i) => this.soLam(i)) };
  }
  tenCham() {
    return this.coCau.map((i) => TEN[this.SX[i].k]).join(', ').replace(/, ([^,]*)$/, ' và $1');
  }

  /* ---------- Đồng hồ, chuyển phần ---------- */
  private chayGio() {
    if (this.run) this.run();
    this.run = null;
    if (this.D.sec < 0 || this.daNop) return;
    const { D } = this,
      s = D.sec;
    D.clk = D.clk || [];
    if (!D.clk[s]) D.clk[s] = A.clk.make(D.left[s]);
    else if (A.clk.resume(D.clk[s])) A.clk.warn(this.KEY);
    D.left[s] = A.clk.secs(D.clk[s]);
    this.luu();
    const het = () => {
      D.left[s] = 0;
      A.toast('Hết giờ phần ' + TEN[this.SX[s].k] + ', bài đã được nộp.');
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
    this.luu();
    this.veDau();
    this.chayGio();
  };
  private sangPhan() {
    this.dung();
    this.D.sec++;
    this.D.tab = 0;
    if (this.daNop) this.ketThuc();
    this.luu();
    this.veDau();
    this.chayGio();
  }
  /* Hỏi trước khi nộp; trả lời xong mà hết giờ đã tự sang phần khác thì thôi */
  private hoi(p: Promise<boolean>) {
    const s = this.D.sec;
    p.then((v) => {
      if (v && this.goc && this.D.sec === s) this.sangPhan();
    });
  }
  nopPhan = () => {
    const si = this.D.sec,
      S = this.SX[si],
      thieu = S.qs.filter((q) => soY(q) > this.daLam(si, q)).map((q) => +q.n);
    if (thieu.length) this.hoi(A.hoiTrong(thieu, A.uiTx('lsTrongNop')));
    else if (!S.qs.length) this.hoi(A.hoiNop(TEN[S.k], []));
    else this.sangPhan();
  };
  private ketThuc() {
    const { D, T } = this,
      S = A.store,
      { ok, all, lam } = this.caDe(),
      tong = all || 1;
    D.rev = 0;
    S.addTest({
      id: T.id,
      title: `Thi thử ${this.nhanDe} · ${T.title} (${this.tenCham()})`,
      skill: 'mock',
      score10: Math.round((ok / tong) * 20) / 2,
      ...(lam * 2 < tong ? { phan: 1 } : {}),
      flags: A.clk.sum(D.clk),
    });
    if (D.ans.some((x) => x && Object.keys(x).length) || D.wb.concat(D.wt).some((x) => x && x.trim())) S.markDay();
    this.ghiCauSai();
  }
  /* Sổ câu sai của Thi thử: ghi từng câu chấm tự động đã làm (câu để trống không vào sổ, cùng luật với buổi học, đề luyện) */
  private ghiCauSai() {
    const { T, D } = this,
      W = A.wbook;
    if (!W) return;
    this.SX.forEach((S, si) =>
      S.parts.forEach((P, pi) =>
        P.items.forEach((q) => {
          if (!this.daLam(si, q)) return;
          const v = D.ans[si][q.n],
            base = {
              src: T.id,
              src_t: T.title,
              src_o: A.MOCKS.indexOf(T),
              sk: TEN[S.k],
              qn: soCau(q),
              ty: P.title,
              o: si * 100 + +q.n,
              ex: q.ex,
              ctx: { k: 'a2', id: T.id, si, pi, set: q.set },
              au: S.k === 'listening' ? q.audio || P.audio || null : null,
            };
          W.note('m', `${T.id}:${S.k[0].toUpperCase()}${q.n}`, this.dung1(q, v), () => {
            if (q.kind === 'qt') return { ...A.wbSnap(q.Q!, v), ...base };
            if (q.kind === 'fl') return { q: q.label + (q.pre || q.suf ? ` (${q.pre || ''}…${q.suf || ''})` : ''), ans: q.ans, u: v || '', ...base };
            if (q.kind === 'mt') {
              const L = P.notices!.map((x) => x[0]);
              return { q: q.q, opts: P.notices!.map((x) => x[0] + ' – ' + x[1].split('\n')[0]), letters: true, a: L.indexOf(q.a as string), u: v || '', ...base };
            }
            return { q: q.q || q.wq || `Chỗ trống (${q.n}) trong đoạn văn`, pic: q.pic, opts: q.opts, a: q.a, u: v == null ? '' : q.opts![v as number], ...base };
          });
        }),
      ),
    );
    W.save();
  }
  lamLai = () => {
    this.dung();
    this.D = this.moi();
    this.luu();
    this.veDau();
  };

  /* ---------- Làm bài ---------- */
  chon(q: CauPhan, v: number | string) {
    if (this.daNop) return;
    this.D.ans[this.D.sec][q.n] = v;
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
    A.qt.stop();
    this.D.tab = i;
    this.luu();
    this.veDau();
  }
  xemLai(i: number) {
    this.D.rev = i;
    this.D.tab = 0;
    this.luu();
    this.ve();
  }
  vietCau(i: number, t: string) {
    this.D.wb[i] = t;
    this.luu();
    this.ve();
  }
  vietBai(i: number, t: string) {
    this.D.wt[i] = t;
    this.luu();
    this.ve();
  }

  /* ---------- Nghe ---------- */
  conNghe(g: string) {
    const nua = this.dangNghe !== g && !!this.D.cut && g in this.D.cut;
    return { nua, con: this.luotNghe - (this.D.played[g] || 0) + (nua ? 1 : 0) };
  }
  private loi(g: string): string {
    for (const S of this.SX)
      for (const P of S.parts) {
        if (P.g === g) return P.audio || '';
        const q = P.items.concat(P.list).find((x) => x.g === g);
        if (q) return q.audio || '';
      }
    return '';
  }
  phat = (g: string) => {
    if (this.dangNghe === g) {
      A.tts.stop();
      this.dangNghe = null;
    } else if (this.daNop || this.conNghe(g).con > 0) {
      A.tts.stop();
      this.nghe1(g);
    }
    this.ve();
  };
  /* Đang thi mà phần là bộ câu (TOEIC): hết đoạn tự chờ rồi phát đoạn kế. File không mở được: trả lại lượt nghe */
  private nghe1(g: string) {
    const { D, au } = this,
      at = D.sec,
      cut = (D.cut = D.cut || {}),
      nua = g in cut && !this.daNop ? cut[g] : null;
    A.mockSets.clear(au);
    const xong = () => {
      this.dangNghe = null;
      const hong = A.tts.failed;
      if (hong && D.played[g] > 0 && nua == null) D.played[g]--;
      if (!hong || nua == null) delete cut[g];
      this.luu();
      this.ve();
      if (hong || !this.dangThi(at)) return;
      A.mockSets.ended(au, this.SX[at].parts, g, D.played, this.luotNghe, (pi, s) => {
        if (!this.dangThi(at)) return;
        const doi = pi !== D.tab;
        D.tab = pi;
        this.nghe1(s.g);
        if (doi) this.veDau();
        else this.ve();
        const el = this.goc!.querySelector(`[data-set="${s.g}"]`);
        if (el) el.scrollIntoView({ block: 'center', behavior: A.calm && A.calm() ? 'auto' : 'smooth' });
      });
    };
    if (!A.tts.play(this.loi(g), xong, A.tts.EXAM)) return A.toast('Trình duyệt này chưa hỗ trợ đọc to.');
    this.dangNghe = g;
    if (nua == null) D.played[g] = (D.played[g] || 0) + 1;
    /* File nghe đang chạy mà tải lại trang, rời trang: nhớ đang nghe tới đâu để nghe tiếp, không mất lượt */
    const el = A.tts._a;
    if (el && !this.daNop) {
      cut[g] = nua || 0;
      if (nua) el.currentTime = nua;
      el.ontimeupdate = () => {
        if (this.dangNghe !== g || !(g in cut) || el.currentTime - cut[g] <= 0.5) return;
        cut[g] = Math.floor(el.currentTime * 10) / 10;
        this.luu();
      };
    }
    this.luu();
  }
  private dangThi(at: number) {
    return !!this.goc && !this.daNop && this.D.sec === at;
  }
  tuPhat(bat: boolean) {
    this.au.off = !bat;
    if (!bat) A.mockSets.clear(this.au);
    this.ve();
  }

  /* ---------- Phần Nói: tự luyện theo đồng hồ. id: "<kỹ năng>:<phần>:<câu>" ---------- */
  noi(id: string, it: { prep?: number; lim: number }) {
    const s = this.spk;
    if (!s || s.id !== id) return this.luot(id, it.prep ? 'prep' : 'speak', it.prep || it.lim, it.lim);
    if (s.phase === 'prep') return this.luot(id, 'speak', it.lim, it.lim);
    this.hetNoi();
  }
  private luot(id: string, phase: 'prep' | 'speak', giay: number, lim: number) {
    if (phase === 'speak') A.ghi.start(this.gk(id));
    else A.ghi.stop();
    this.thoiNoi();
    const s: NonNullable<MayNhieuPhan['spk']> = { id, phase, time: giay };
    s.t = setInterval(() => {
      s.time--;
      if (s.time > 0) this.nhip();
      else if (phase === 'prep') this.luot(id, 'speak', lim, lim);
      else this.hetNoi();
    }, 1000);
    this.spk = s;
    this.ve();
  }
  private hetNoi() {
    this.thoiNoi();
    A.ghi.stop(() => this.goc && this.ve());
    this.ve();
  }

  /* ---------- Mảnh dùng chung còn là chuỗi HTML: thanh số câu, câu hỏi của qt.js ---------- */
  private cauQT(o: Element): { ma: string; Q: CauQT; v: LamQT } | null {
    const k = o.closest<HTMLElement>('[data-mq]'),
      si = this.D.sec;
    if (!k || this.daNop || si < 0) return null;
    const ma = k.dataset.mq!;
    for (const P of this.SX[si].parts) {
      const q = P.list.find((x) => String(x.n) === ma);
      if (q) return { ma, Q: q.Q!, v: (this.D.ans[si][ma] = this.D.ans[si][ma] || A.qt.fresh(q.Q!)) as LamQT };
    }
    return null;
  }
  bam(b: HTMLElement) {
    const d = b.dataset;
    if (d.go != null) {
      if (+d.go !== this.D.tab) A.qt.stop();
      this.D.tab = +d.go;
      this.luu();
      this.ve();
      return A.rl.jump(this.goc!.querySelector('[data-rlwrap]'), d.gon!);
    }
    if (d.qa == null || d.qi == null) return;
    const x = this.cauQT(b);
    if (!x) return;
    const dd = Object.assign({}, d),
      si = this.D.sec;
    if (d.qa === 'rrec') this.dangNghe = null;
    A.qt.click(x.Q, x.v, d, () => {
      if (!this.dangThi(si)) return;
      this.luu();
      this.ve();
    });
    this.luu();
    this.ve();
    A.qt.refocus(this.goc!.querySelector(`[data-mq="${x.ma}"]`), dd);
  }
  goChu(o: HTMLInputElement) {
    if (!o.dataset || o.dataset.qin == null) return;
    const x = this.cauQT(o);
    if (!x) return;
    A.qt.input(x.Q, x.v, o);
    this.luu();
    if (o.tagName !== 'SELECT') return this.nhip('go'); /* đang gõ: chỉ vẽ lại số câu đã làm */
    /* chọn trong danh sách thả xuống: vẽ lại cả câu, con trỏ về đúng ô vừa chọn */
    const qb = o.dataset.qb;
    this.ve();
    const f = this.goc!.querySelector<HTMLElement>(`[data-mq="${x.ma}"] select[data-qb="${qb}"]`);
    if (f) f.focus({ preventScroll: true });
  }
}
