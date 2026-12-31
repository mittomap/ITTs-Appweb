import { A, type BaiMentor, type CauNhanh } from '../nen/app';
import { Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { PhuongAn } from '../nen/lam-bai';
import { dangKy, useChan } from '../nen/man';
import { May, useMay, useNhip } from '../nen/may';

/* Luyện nhanh 5 phút, luyện theo một dạng câu, bài Mentor giao: từng câu một, chọn rồi bấm Kiểm tra, chấm ngay.
   Chọn câu nào: A.luyenNhanh (src/js/views/qbank.js) */
const GIAY = 300; /* đồng hồ của Luyện nhanh, chỉ để biết nhịp, hết giờ không khóa bài */
class MayNhanh extends May {
  Q: CauNhanh[];
  qi = 0;
  pick: number | null = null; /* đáp án đã chấm */
  sel: number | null = null; /* đang chọn, chưa chấm: chạm nhầm không mất câu */
  res: boolean[] = [];
  combo = 0;
  best = 0;
  fx = false; /* vừa chấm xong: bé, chấm tiến độ nảy nhẹ một lần */
  dangNghe = false;
  truot = false; /* bài đọc vừa mở ra: chạy hiệu ứng trượt */
  t0 = performance.now();
  tEnd = 0;
  /* Bài đọc mở sẵn theo RULES.passageOpen. muon: học viên bấm Thu gọn, Xem bài đọc thì giữ cho các câu sau của lượt.
     Chấm xong thì luôn mở để thấy chỗ tô bằng chứng, Thu gọn lúc này chỉ áp cho câu đang xem (muonCau) */
  private muon: boolean | null = null;
  private muonCau: boolean | null = null;
  private daMo: unknown = null;
  private bamMo = false;
  private ma = Date.now().toString(36);
  private SK: string;
  private nhipGio: ReturnType<typeof setInterval> | null = null;
  private tiep = false;

  constructor(
    readonly kind: string,
    readonly bai: BaiMentor | null,
    private maBai: string,
    Q: CauNhanh[],
  ) {
    super();
    this.Q = Q;
    this.SK = 'itts-exam-nhanh-' + (maBai ? 'hw' : kind);
    /* Lượt đang dở giữ trên máy trong ngày: tải lại trang, điện thoại tắt tab, thoát ra rồi vào lại đều làm tiếp đúng câu đó */
    try {
      const v = JSON.parse(localStorage.getItem(this.SK) || 'null');
      if (v && v.d === A.today() && v.h === maBai && Array.isArray(v.ks) && Array.isArray(v.res) && v.qi < v.ks.length) {
        const L: (CauNhanh | null)[] = v.ks.map((k: string) => A.luyenNhanh.lai(k));
        if (L.every(Boolean)) {
          this.Q = L as CauNhanh[];
          this.qi = v.qi;
          this.pick = v.pick;
          this.res = v.res;
          this.combo = v.combo || 0;
          this.best = v.best || 0;
          this.ma = v.run || this.ma;
          this.t0 = performance.now() - (v.s || 0) * 1000;
          this.tiep = true;
        }
      }
    } catch (e) {
      /* bản lưu hỏng: lượt mới */
    }
    this.tinhMo();
  }
  get daily() {
    return this.kind === 'daily';
  }
  get xong() {
    return this.qi >= this.Q.length;
  }
  get cau() {
    return this.Q[this.qi];
  }
  get mo() {
    return this.pick != null ? this.muonCau !== false : this.muon != null ? this.muon : A.rule('passageOpen') !== false;
  }
  con = () => Math.max(0, GIAY - Math.floor((performance.now() - this.t0) / 1000));
  dung = () => this.res.filter(Boolean).length;
  private luu() {
    try {
      if (this.xong || !this.res.length) localStorage.removeItem(this.SK);
      else {
        const { qi, pick, res, combo, best } = this;
        localStorage.setItem(
          this.SK,
          JSON.stringify({ d: A.today(), h: this.maBai, ks: this.Q.map((x) => x.k), qi, pick, res, combo, best, run: this.ma, s: Math.round((performance.now() - this.t0) / 1000) }),
        );
      }
    } catch (e) {
      /* đầy bộ nhớ: bỏ qua */
    }
  }
  /* Nhịp học: đo từ lúc câu hiện tới lúc chấm */
  private maNhip() {
    return 'q:' + this.cau.k + ':' + this.ma + this.qi;
  }
  private doNhip() {
    if (!A.pace) return;
    if (this.xong) return A.pace.leave();
    const c = this.cau;
    if (this.pick == null) A.pace.start(this.maNhip(), { kd: 'q.' + c.t, sk: c.T.skill, e: A.pace.est.drill(c.T, c.q), rd: A.luyenNhanh.daGap(c.k) });
  }
  /* Câu hỏi nói thẳng tới một đoạn ("What does notice 5 mean?"): khung bài đọc cuộn sẵn tới đoạn đó */
  private toiDoan() {
    if (this.pick != null || this.xong || !this.goc) return;
    const pv = this.goc.querySelector<HTMLElement>('.dr .passage'),
      m = /\b(?:notice|text|paragraph|email|message|sign|advert|person|đoạn)\s*(\d+)\b/i.exec(this.cau.q.p || ''),
      e = pv && m && pv.querySelectorAll<HTMLElement>('p')[+m[1] - 1];
    if (e) pv.scrollTop = Math.max(0, e.offsetTop - pv.offsetTop - 8);
  }
  /* Chỉ trượt khi bài đọc vừa mở ra (đổi bài, bấm mở), không chạy lại khi chọn đáp án */
  private tinhMo() {
    const T = this.xong ? null : this.cau.T,
      co = !!T && T.skill === 'reading' && this.mo;
    this.truot = co && this.daMo !== T && (this.pick == null || this.bamMo);
    this.daMo = co ? T : null;
    this.bamMo = false;
  }
  private veCau(doiCau = false) {
    this.tinhMo();
    this.ve();
    this.fx = false;
    if (doiCau) this.toiDoan();
    this.doNhip();
  }
  protected vao() {
    this.toiDoan();
    this.doNhip();
    if (this.tiep) A.toast(A.uiTx('drGo'));
    this.tiep = false;
    if (this.daily) this.nhipGio = setInterval(() => this.nhip(), 1000);
  }
  protected ra() {
    if (this.nhipGio) clearInterval(this.nhipGio);
    this.nhipGio = null;
    A.tts.stop();
    if (A.pace) A.pace.pause();
  }
  chon = (k: number) => {
    if (this.pick != null) return;
    this.sel = k;
    this.veCau();
  };
  kiemTra = () => {
    if (this.pick != null || this.sel == null || !this.goc) return;
    const c = this.cau,
      goc = this.goc,
      nut = () => goc.querySelector(`[data-pk="${this.pick}"]`),
      ok = this.sel === c.q.a;
    this.pick = this.sel;
    this.sel = null;
    A.tts.stop();
    this.dangNghe = false;
    this.res[this.qi] = ok;
    A.tieng(ok ? 'ok' : 'no');
    A.recordQ(c.T, c.i, ok, this.pick);
    A.store.markDay();
    if (A.pace) A.pace.after(A.pace.answer(this.maNhip(), ok));
    /* Bài đọc đang thu gọn mà nay mở ra để thấy bằng chứng: giữ đáp án vừa chọn đứng yên trên màn */
    const y0 = nut()!.getBoundingClientRect().top;
    this.combo = ok ? this.combo + 1 : 0;
    this.best = Math.max(this.best, this.combo);
    this.fx = true;
    this.luu();
    this.veCau();
    const n = nut();
    if (n) window.scrollBy(0, n.getBoundingClientRect().top - y0);
    if (this.qi + 1 >= this.Q.length) A.weakNudge();
    const m = goc.querySelector<HTMLElement>('mark.ev'),
      pv = m && m.closest<HTMLElement>('.passage');
    if (pv) pv.scrollTo({ top: Math.max(0, m.offsetTop - pv.offsetTop - 40), behavior: 'smooth' });
  };
  moBai = () => {
    const nay = !this.mo;
    if (this.pick != null) this.muonCau = nay;
    else this.muon = nay;
    this.bamMo = nay;
    this.veCau(true);
  };
  phat = () => {
    if (this.dangNghe) {
      A.tts.stop();
      this.dangNghe = false;
    } else if (
      A.tts.play(this.cau.q.audio!, () => {
        this.dangNghe = false;
        this.ve();
      })
    )
      this.dangNghe = true;
    else A.toast('Trình duyệt này chưa hỗ trợ đọc to.');
    this.veCau();
  };
  /* Sang câu khác: đoạn nghe của câu cũ dừng theo */
  private im() {
    A.tts.stop();
    this.dangNghe = false;
  }
  sau = () => {
    if (this.pick == null) return;
    this.im();
    this.qi++;
    this.pick = this.sel = this.muonCau = null;
    this.luu();
    if (this.xong) {
      const r = this.dung(),
        n = this.Q.length;
      this.tEnd = performance.now();
      if (this.daily) A.luyenNhanh.ghiNgay(r, n);
      if (this.bai) {
        this.bai.res = { r, n, at: Date.now() };
        A.store.save();
      }
    }
    this.veCau(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  lai = () => {
    this.im();
    this.ma = Date.now().toString(36);
    this.Q = A.luyenNhanh.chon(this.kind, this.bai);
    this.qi = this.tEnd = this.combo = this.best = 0;
    this.pick = this.sel = this.muon = this.muonCau = null;
    this.daMo = null;
    this.res = [];
    this.t0 = performance.now();
    this.veCau(true);
    window.scrollTo({ top: 0 });
  };
}

/* Hàng chấm tiến độ: mỗi câu một chấm, đúng xanh, sai đỏ, câu đang làm viền màu bé */
function HangCham({ M }: { M: MayNhanh }) {
  const { Q, qi, res, fx } = M;
  return (
    <ol className="dr-dots [list-style:none] m-0 px-1 py-0 flex items-center [&_li]:flex-1 [&_li]:flex [&_li]:items-center [&_li:first-child]:flex-none max-600:[&_span]:w-6.5 max-600:[&_span]:h-6.5 max-600:[&_span]:text-12" aria-label={`Tiến độ ${Math.min(qi + 1, Q.length)}/${Q.length}`}>
      {Q.map((x, i) => {
        const st = res[i] === true ? 'ok' : res[i] === false ? 'no' : i === qi ? 'cur' : '';
        return (
          <li key={i} className={st + (fx && i === qi ? ' pop' : '')} title={`Câu ${i + 1}: ${A.QTYPES[x.t].name}`}>
            <span>{st === 'ok' ? <Icon ve="check" s={14} /> : st === 'no' ? <Icon ve="x" s={14} /> : i + 1}</span>
          </li>
        );
      })}
    </ol>
  );
}
function GioNhanh({ M }: { M: MayNhanh }) {
  useNhip(M);
  const L = M.con();
  return (
    <span className={'dr-pill tm' + (L < 60 ? ' low' : '')} id="dr-t" aria-label="Thời gian còn lại">
      <Icon ve="clock" s={15} /> <span>{A.fmt(L)}</span>
    </span>
  );
}
function DauCau({ M }: { M: MayNhanh }) {
  const { pick, combo, qi, fx, cau } = M,
    ok = pick != null && pick === cau.q.a,
    D = A.QTYPES[cau.t],
    mood = pick == null ? 'think' : ok ? (combo >= 3 ? 'combo' : 'ok') : 'sad',
    noi = pick == null ? A.line('think', qi) : ok ? (combo >= 3 ? A.line('combo', combo, combo) : A.line('ok', qi + M.res.length)) : A.line('no', qi);
  return (
    <div className={'dr-hero' + (fx ? ' fx' : '')}>
      <div className="dr-bd flex-none w-18 h-18 grid place-items-center rounded-[50%] bg-[color:var(--bfw)] max-600:w-14 max-600:h-14 max-600:[&_svg]:w-12 max-600:[&_svg]:h-12">
        <Html h={A.buddyArt(mood, 64)} />
      </div>
      <div className="dr-say flex-1 min-w-0 flex flex-col gap-1">
        <small>
          {`Câu ${qi + 1}/${M.Q.length} · `}
          <b>{D.name}</b>
          {` · ${D.skill === 'reading' ? 'Đọc' : 'Nghe'}`}
        </small>
        <p>
          <Html h={noi} />
        </p>
      </div>
      <div className="dr-pills flex items-center gap-1.5 flex-none self-start max-600:flex-row max-600:w-full max-600:justify-start max-600:flex-wrap">
        {M.daily ? <GioNhanh M={M} /> : null}
        <span className={'dr-pill cb' + (combo >= 2 ? ' on' : '') + (fx && combo >= 2 ? ' pop' : '')} title="Số câu đúng liên tiếp">
          <Icon ve="flame" s={15} />
          {` x${combo}`}
        </span>
      </div>
    </div>
  );
}
function BaiDoc({ M, dau }: { M: MayNhanh; dau: { text: string } | null }) {
  const { T } = M.cau,
    P = T.passage!,
    mo = M.mo;
  return (
    <>
      <div className="dr-src flex items-center gap-3 px-3 py-2.5 rounded-12 bg-soft2 border border-line max-600:flex-wrap max-600:gap-2">
        <span className="flex-none text-12 font-bold uppercase tracking-[.05em] px-0 py-1 text-mute max-600:hidden">Bài đọc</span>
        <div className="dr-src-t flex-1 min-w-0 flex flex-col">
          <b>{P.title}</b>
          <small>{`${P.text.length} đoạn · ${T.title}`}</small>
        </div>
        <button className={'btn btn-sm ' + (mo || M.pick != null ? 'b-o' : 'b-r')} data-act="ptoggle" aria-expanded={mo} aria-controls="dr-pass" onClick={M.moBai}>
          {mo ? 'Thu gọn' : 'Xem bài đọc'}
        </button>
      </div>
      {mo ? (
        <div className={'passage' + (M.truot ? ' p-in' : '')} id="dr-pass" tabIndex={0}>
          <Html h={A.passageHTML(T, dau ? [{ n: null, on: true, ...dau }] : [])} />
        </div>
      ) : null}
    </>
  );
}
function BaiNghe({ M, dau }: { M: MayNhanh; dau: { text: string } | null }) {
  const { q } = M.cau,
    loi = M.pick != null ? A.qt.scriptOf(q) : '';
  return (
    <>
      <div className="audio">
        <button className={'play' + (M.dangNghe ? ' on' : '')} data-act="play" aria-label="Nghe đoạn" onClick={M.phat}>
          <Icon ve={M.dangNghe ? 'stop' : 'play'} />
        </button>
        {A.tts.ok ? <Html h={A.tts.speedBtn()} /> : null}
        <div className="meta">
          <b>Bấm để nghe</b>
          {M.pick == null ? 'Khi luyện, bạn nghe lại được.' : ''}
        </div>
      </div>
      {loi ? (
        <div className="transcript">
          <Html h={A.markIn(loi, dau ? [{ n: null, on: true, ...dau }] : [])} />
        </div>
      ) : null}
    </>
  );
}
function MotCau({ M }: { M: MayNhanh }) {
  const { pick, sel, cau, qi } = M,
    { T, q, i } = cau,
    doc = T.skill === 'reading',
    dau = pick != null ? A.qEvidence(T, q) : null,
    noi = `${T.title} · Câu ${i + 1}`,
    key = A.optTxt(q.opts, q.a);
  return (
    <>
      <DauCau M={M} />
      <HangCham M={M} />
      <section key={qi} className="card pad dr">
        {doc ? <BaiDoc M={M} dau={dau} /> : <BaiNghe M={M} dau={dau} />}
        <div className="eq-h">
          <h4>{q.p}</h4>
          <div className="rl-acts">
            <Html
              h={
                A.askCtx(
                  { where: 'Luyện nhanh · ' + noi, part: doc ? 'reading' : 'listen', q: q.p || '', mine: A.optTxt(q.opts, pick), right: pick != null ? key : '', opts: q.opts, key },
                  'sm',
                ) + A.reportBtn({ where: noi, ...A.duongDe(T, i) }, 'sm')
              }
            />
          </div>
        </div>
        <PhuongAn opts={q.opts!} chon={pick != null ? pick : sel} dung={pick != null ? q.a : undefined} khoa={(k) => ({ 'data-pk': String(k) })} bam={M.chon} />
        {pick != null ? (
          <>
            <Html h={A.qExplain(T, q, pick)} />
            <div className="chips justify-end sticky bottom-0 z-5 -mx-2 my-0 px-2 py-2.5 bg-card rounded-12 max-759:bottom-[calc(66px_+_env(safe-area-inset-bottom))]">
              <button className="btn b-r" data-act="next" onClick={M.sau}>
                {(qi + 1 < M.Q.length ? 'Câu tiếp' : 'Xem kết quả') + ' '}
                <Icon ve="next" s={16} />
              </button>
            </div>
          </>
        ) : (
          <div className="dr-chk flex justify-end max-759:[&:has(.b-g)]:sticky max-759:[&:has(.b-g)]:bottom-[calc(66px_+_env(safe-area-inset-bottom))] max-759:[&:has(.b-g)]:z-6 max-759:[&:has(.b-g)]:-mx-1 max-759:[&:has(.b-g)]:my-0 max-759:[&:has(.b-g)]:px-1 max-759:[&:has(.b-g)]:py-2 max-759:[&:has(.b-g)]:bg-card">
            <button className={'btn ' + (sel == null ? 'b-x' : 'b-g')} data-act="check" disabled={sel == null} onClick={M.kiemTra}>
              Kiểm tra
            </button>
          </div>
        )}
      </section>
    </>
  );
}
const PhaoGiay = () => (
  <div className="confetti absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
    {Array.from({ length: 14 }, (_, i) => (
      <i key={i} style={{ '--x': `${(i * 37) % 100}%`, '--d': `${(i % 5) * 0.12}s`, '--r': `${(i * 53) % 360}deg` } as object} />
    ))}
  </div>
);
const O = ({ so, chu, cls }: { so: string; chu: string; cls: string }) => (
  <div className={'dr-tile flex flex-col items-center gap-0.5 px-1.5 py-3 rounded-12 border-[1.5px] border-line bg-soft2 [&_b]:text-22 [&_b]:[font-variant-numeric:tabular-nums] [&_small]:text-[12.5px] [&_small]:text-mute ' + cls}>
    <b>{so}</b>
    <small>{chu}</small>
  </div>
);
function KetQua({ M }: { M: MayNhanh }) {
  const { Q, res, daily } = M,
    r = M.dung(),
    n = Q.length,
    k = r >= n - 1 ? 'win' : r >= n * 0.7 ? 'ok' : r >= n / 2 ? 'mid' : 'meh';
  return (
    <section className="card dr-end overflow-hidden p-0">
      <div className="dr-end-hero">
        {k === 'win' ? <PhaoGiay /> : null}
        <Html h={A.buddyArt(k === 'win' ? 'win' : k === 'ok' ? 'ok' : k === 'mid' ? 'think' : 'sad', 104)} />
        <div className="eyebrow">{daily ? 'Luyện nhanh 5 phút' : 'Luyện dạng ' + A.QTYPES[M.kind].name}</div>
        <h2>{k === 'win' ? 'Xuất sắc!' : k === 'ok' ? 'Làm tốt lắm!' : k === 'mid' ? A.uiTx('drMidT', { r, n }) : 'Cố thêm chút nữa nhé!'}</h2>
        <p className="m-0 max-w-[520px] bg-[color:var(--bfw)] px-3.5 py-2 rounded-12 text-[14.5px] text-[#2A1A10]">
          <Html h={`${A.buddyName()}: ${k === 'mid' ? A.esc(A.uiTx('drMidS')) : A.line(k, r)}`} />
        </p>
      </div>
      <div className="dr-end-body flex flex-col gap-3.5 px-5.5 pt-1.5 pb-5.5">
        <HangCham M={M} />
        <div className="grid grid-cols-[repeat(3,1fr)] gap-2.5">
          <O so={`${r}/${n}`} chu="Câu đúng" cls="g" />
          <O so={'x' + M.best} chu="Combo" cls="c" />
          <O so={A.fmt(Math.round((M.tEnd - M.t0) / 1000))} chu="Thời gian" cls="t" />
        </div>
        {daily ? (
          <p className="m-0 text-center text-14 text-ink2 [&_svg]:[vertical-align:-3px] [&_svg]:text-org">
            <Icon ve="flame" s={16} />
            {' Đã giữ chuỗi ngày học hôm nay. Chuỗi hiện tại: '}
            <b>{`${A.store.streak()} ngày`}</b>.
          </p>
        ) : null}
        <div className="tb">
          {Q.map((x, i) => (
            <span key={i} className={res[i] ? 'ok' : 'no'}>
              {`${i + 1}. ${A.QTYPES[x.t].name} `}
              <Icon ve={res[i] ? 'check' : 'x'} s={14} />
            </span>
          ))}
        </div>
        <div className="chips">
          {A.wbook && res.some((x) => x === false) ? <Html h={A.wbook.link('p', '')} /> : null}
          <a className="btn b-o" href={A.url.practice()}>
            Về Luyện tập
          </a>
          <button className="btn b-r" data-act="again" onClick={M.lai}>
            {daily ? 'Thêm 5 câu' : 'Luyện tiếp dạng này'}
          </button>
        </div>
      </div>
    </section>
  );
}
function LuyenNhanh({ M }: { M: MayNhanh }) {
  const khung = useMay(M);
  useChan(!M.xong && (M.qi > 0 || M.pick != null) ? 'Bạn đang làm dở lượt luyện này. Nếu thoát ra, hôm nay vào lại là làm tiếp từ câu này.' : null);
  return (
    <div id="dr-root" className="stack dr-wrap" {...khung}>
      {M.xong ? <KetQua M={M} /> : <MotCau M={M} />}
    </div>
  );
}

/* kind: 'daily' hoặc mã dạng câu; maBai: bài Mentor giao (store.mhw) */
dangKy('drill', (kind0, maBai) => {
  const bai = A.luyenNhanh.bai(maBai);
  if (maBai && !bai) return null;
  const kind = bai ? bai.t : kind0 || '',
    daily = kind === 'daily';
  if (!daily && !A.QTYPES[kind]) return null;
  const Q = A.luyenNhanh.chon(kind, bai);
  if (!Q.length && !bai) {
    const de = A.luyenNhanh.coDe(kind);
    if (de) return () => A.views.testWall('Luyện tập', 'p', de, daily ? '' : '1'); /* dạng này chỉ có trong đề đang khóa */
  }
  if (!Q.length) return null; /* ngân hàng không còn câu nào của dạng này */
  const M = new MayNhanh(kind, bai, maBai || '', Q);
  return {
    title: daily ? 'Luyện nhanh 5 phút' : bai ? A.uiTx('hwTitle') + ': ' + A.QTYPES[kind].name : 'Luyện dạng ' + A.QTYPES[kind].name,
    edit: () => (daily ? '#/soan/luyen-tap' : '#/dang-cau-hoi'),
    crumb: [A.url.practice(), 'Luyện tập'],
    than: <LuyenNhanh M={M} />,
  };
});
