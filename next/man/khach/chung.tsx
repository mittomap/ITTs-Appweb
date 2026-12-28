import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { A, type KhoaHoc } from '../nen/app';
import { Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { useDuLieu, veLai } from '../nen/man';
import { G, MucThemNua, ThanhKeo, coMucThem } from '../tu-van/chung';
import type { KetQua, NhuCauThang } from '../tu-van/kieu';
import { MayTuVan } from '../tu-van/may';

/* Mảnh chung của các màn khách (chưa đăng nhập). Câu trả lời, phép tính, tin gửi tư vấn viên: A.khach (src/js/views/guest.js).
   U: chữ sửa trong admin › Chữ trên app (gf*, gx*, gt*), câu ở đây là dự phòng khi ô trống */
export const K = () => A.khach!;
export const U = (k: string, d: string, v?: Record<string, unknown>) =>
  A.dien((A.UI_TEXT || {})[k] || d, v);
export type TrangThai = ReturnType<typeof K>['nay'] extends () => infer T ? T : never;
/* tên bé có màu của bé */
export const TenBe = () => <Html h={A.buddyName ? A.buddyName() : 'Bé Cam'} />;
/* Hình bé vẽ theo khung (A.buddyArt), đổi bé thì đổi theo */
export function Hinh({ mood, s }: { mood: string; s: number }) {
  return <Html h={A.buddyArt(mood, s)} />;
}
export const chonKy = (XS: string[]) => {
  const g = A.guestExam(),
    e = A.goalState!.get().exam;
  return XS.includes(g) ? g : XS.includes(e) ? e : XS[0];
};
/* Thanh chọn kỳ thi ở Học thử, Học phí */
export function ThanhKyThi({ XS, ex, bam }: { XS: string[]; ex: string; bam: (e: string, nut: Element) => void }) {
  return (
    <div className="sh-seg" role="radiogroup" aria-label={U('gExamQ', 'Bạn thi gì?')}>
      {XS.map((e) => (
        <button key={e} type="button" role="radio" data-gtex={e} aria-checked={e === ex} onClick={(ev) => bam(e, ev.currentTarget)}>
          {e}
        </button>
      ))}
    </div>
  );
}
/* Sang Tư vấn lộ trình, mở đúng một câu (hoặc kết quả) */
export const toiTuVan = (buoc: string) => {
  K().de.luu(null);
  K().datBuoc(buoc);
  A.loc.hash = '#/tu-van';
};
export const NutZalo = ({ cls = 'btn b-o', chu, bam }: { cls?: string; chu: string; bam?: () => void }) => (
  <button type="button" className={cls} data-gfzalo="" onClick={bam || (() => A.zaloAsk(K().tomTat(K().nay())))}>
    <Icon ve="zalo" s={16} />
    {' ' + chu}
  </button>
);

/* Những gì khách đã chọn: dòng tóm tắt bấm để sửa (điện thoại: ngay dưới thanh tiến độ) */
export function DaChon({ X, nay, bam }: { X: TrangThai; nay?: string; bam: (buoc: string, nut: Element) => void }) {
  const L = K().daChon(X);
  if (!L.length) return null;
  return (
    <div className="gx-picks" aria-label={U('gxPicksL', 'Bạn đã chọn, bấm để sửa')}>
      {L.map(([k, v]) =>
        k === nay ? (
          <span key={k} className="gx-pick on" aria-current="step">
            {v}
          </span>
        ) : (
          <button key={k} type="button" className="gx-pick" data-gxstep={k} title={U('gxPickEdit', 'Bấm để sửa')} onClick={(e) => bam(k, e.currentTarget)}>
            {v}
            <Icon ve="pen" s={12} />
          </button>
        ),
      )}
    </div>
  );
}

/* ---------- Sân khấu: khung điện thoại chiếu cảnh quay từ app thật, bé đứng cạnh nói theo cảnh ----------
   (anh 22/12/2026: "yêu cầu về ấn tượng anh nghĩ là ko đạt được điểm nào": 3 hướng dựng thật, Fable chấm độc lập, thắng là "sân khấu sản phẩm"; quy tắc: docs/10 mục 49).
   Cảnh cận, khổ dọc, quay bằng scripts/clip-khach.js (assets/gioi-thieu/vd/<tên>.mp4 + .webp ảnh chờ): mỗi cảnh một khoảnh khắc, chữ đọc được trong khung điện thoại.
   Mỗi trang một cảnh đúng mục đích: mở đầu = chọn đáp án bé phản ứng (TOEIC: video dừng lại hỏi), chọn xong = lộ trình; Tư vấn = lộ trình; Học thử = chấm điểm thi thử; Học phí = sổ câu sai */
export type Canh = 'be-cau' | 'video-hoi' | 'lo-trinh' | 'thi-thu-diem' | 'so-cau-sai';
export const canhKy = (ex: string): Canh => (ex === 'TOEIC' ? 'video-hoi' : 'be-cau');
/* Bé nói theo từng lúc của clip: [giây, mặt bé, khóa chữ, chữ mặc định] (chữ sửa trong admin, nhóm gxSay_) */
const LOI: Record<Canh, [number, string, string, string][]> = {
  'be-cau': [
    [0, 'hi', 'gxSay_be1', 'Xem nè, bạn ấy đang làm câu hỏi trong bài học.'],
    [3, 'think', 'gxSay_be2', 'Chọn sai là mình giải thích liền, khỏi đoán mò!'],
  ],
  'video-hoi': [
    [0, 'hi', 'gxSay_vh1', 'Bài giảng TOEIC chạy như video bình thường.'],
    [3.6, 'think', 'gxSay_vh2', 'Tới chỗ quan trọng, video dừng lại hỏi bạn.'],
    [8.2, 'win', 'gxSay_vh3', 'Trả lời xong mới học tiếp, nhớ lâu hơn hẳn!'],
  ],
  'lo-trinh': [
    [0, 'hi', 'gxSay_lt1', 'Có ngày thi, app chia việc tới đúng hôm đó.'],
    [2.6, 'ok', 'gxSay_lt2', 'Mở app ra là biết hôm nay học gì.'],
  ],
  'thi-thu-diem': [
    [0, 'win', 'gxSay_tt1', 'Nộp bài thi thử là có điểm liền.'],
    [4.2, 'think', 'gxSay_tt2', 'Có điểm từng kỹ năng, biết mình yếu chỗ nào.'],
  ],
  'so-cau-sai': [
    [0, 'think', 'gxSay_sc1', 'Câu nào sai, app ghi vào sổ cho bạn.'],
    [3.6, 'ok', 'gxSay_sc2', 'Bấm Làm lại câu này, ôn đúng chỗ còn yếu.'],
  ],
};
type Mang = { connection?: { saveData?: boolean; effectiveType?: string } };
/* Giảm chuyển động hoặc tiết kiệm dữ liệu: chỉ ảnh chờ. Clip chỉ chạy khi đang trong tầm mắt */
export function DienThoai({ c, nho, luc }: { c: Canh; nho?: boolean; luc?: (giay: number) => void }) {
  const v = useRef<HTMLVideoElement>(null),
    po = `assets/gioi-thieu/vd/${c}.webp`,
    [yen] = useState(() => {
      const m = (navigator as Mang).connection;
      return matchMedia('(prefers-reduced-motion: reduce)').matches || !!(m && (m.saveData || /2g/.test(m.effectiveType || '')));
    });
  useLayoutEffect(() => {
    const o = v.current;
    if (!o || !('IntersectionObserver' in window)) return;
    o.muted = true;
    const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? void o.play().catch(() => {}) : o.pause())), { threshold: 0.35 });
    io.observe(o);
    return () => io.disconnect();
  }, [c]);
  return (
    <div className={'gx-dev ph' + (nho ? ' sm' : '')}>
      {yen ? (
        <img src={po} alt="" loading="lazy" />
      ) : (
        <video
          key={c}
          ref={v}
          data-gxv={c}
          src={`assets/gioi-thieu/vd/${c}.mp4`}
          poster={po}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          onTimeUpdate={luc ? (e) => luc(e.currentTarget.currentTime) : undefined}
        />
      )}
    </div>
  );
}
/* loi: câu cố định (vd lộ trình của khách), khi đó bé không đổi lời theo clip. Bấm bé: mở trợ lý, như bấm bé nổi */
export function SanKhau({ c, loi, mat = 'win', co = 96 }: { c: Canh; loi?: string; mat?: string; co?: number }) {
  const L = LOI[c],
    goc = useRef<HTMLDivElement>(null),
    bong = useRef<HTMLDivElement>(null),
    [luc, datLuc] = useState({ c, k: 0 }),
    k = luc.c === c ? luc.k : 0,
    ma = loi ? mat : L[k][1],
    MAT = loi ? [mat] : [...new Set(L.map((x) => x[1]))];
  /* Bé nổi (trợ lý) ẩn khi bé sân khấu đang trong tầm mắt: một bé mỗi màn, không đè lên khung cảnh và nút trên điện thoại */
  useLayoutEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const co2 = document.documentElement.classList,
      g = goc.current!,
      dem = () => co2.toggle('gx-stg-in', !!document.querySelector('.gx-stg[data-in="1"]')),
      io = new IntersectionObserver(
        (es) => {
          es.forEach((e) => (g.dataset.in = e.isIntersecting ? '1' : ''));
          dem();
        },
        { threshold: 0.2 },
      );
    io.observe(g);
    return () => {
      io.disconnect();
      g.dataset.in = '';
      dem();
    };
  }, []);
  const doi = (giay: number) => {
    let i = 0;
    L.forEach((x, j) => {
      if (giay >= x[0]) i = j;
    });
    if (i === k) return;
    datLuc({ c, k: i });
    const b = bong.current!;
    b.classList.remove('gx-pop');
    void b.offsetWidth;
    b.classList.add('gx-pop');
  };
  return (
    <div className="gx-stg" data-stg={c} data-fix={loi ? '1' : undefined} ref={goc}>
      <div className="gx-stbe" onClick={() => A.assistOpen && A.assistOpen()}>
        <div className="gx-obub gx-pop" aria-live="polite" ref={bong}>
          <TenBe />
          <p>{loi || U(L[k][2], L[k][3])}</p>
        </div>
        <div className="gx-oart">
          {MAT.map((m) => (
            <span key={m} data-mood={m} hidden={m !== ma}>
              <Hinh mood={m} s={co} />
            </span>
          ))}
        </div>
      </div>
      <DienThoai c={c} luc={loi ? undefined : doi} />
    </div>
  );
}

/* ---------- Học phí theo tháng: thanh trượt 1–12 có nút − / +, thông tin ngay dưới (dùng ở kết quả tư vấn và trang Học phí) ----------
   gm: số tháng gợi ý (0: chưa có lộ trình); N: A.moNeedOf; R: lộ trình đang tính, có thì kèm khối Bạn muốn thêm gì không, lựa chọn lưu chung với form tư vấn
   nên đi theo tới đăng ký, thanh toán. gon: đứng dưới khối lời khuyên (đã nói số tháng vừa, thiếu hay dư, mốc nào rẻ hơn), chỉ ghi học tới ngày nào */
export function HocPhiThang({ ex, gm, N, nhan, dam, gon, R: R0 }: { ex: string; gm: number; N: NhuCauThang | null; nhan?: string; dam?: boolean; gon?: boolean; R?: KetQua }) {
  const ve = useDuLieu(),
    sig = String((N || {}).sig || ''),
    mx = Math.max(1, Math.round(+(G().mMax || 0) || 12)),
    /* Tự học hay kèm Mentor (bảng giá 28/12/2026): không có khối Bạn muốn thêm gì thì chọn ngay trên thanh; App kèm Mentor chỉ có các mốc bán kèm */
    [kemTu, datKemTu] = useState(false),
    coKem = !R0 && !!A.mentorKem(ex, 1) && A.comboMarks(A.GOAL, ex).length > 0,
    kem = (R0 && R0.ok && R0.kemMarks) || (coKem && kemTu ? A.comboMarks(A.GOAL, ex) : null),
    m0 = K().thang.nay(ex, gm, sig),
    m = kem ? kem.find((x) => x >= m0) || kem[kem.length - 1] : m0,
    MK = coKem && kemTu ? A.mentorKem(ex, m) : undefined,
    R = R0 && R0.ok && !R0.cls ? K().tinhCaThem(K().nay(), m) : R0 /* giá Mentor đi theo số tháng đang kéo */,
    ST = kem || Array.from({ length: mx }, (_, k) => k + 1),
    P = A.monthPlan(m, ex),
    X = G().text || {},
    them = R && R.ok ? R.totalPrice - R.planPrice : 0,
    hoan = A.hoanTx();
  const dat = (v: number) => {
    K().thang.dat(ex, Math.min(mx, Math.max(1, v)), gm, sig);
    ve();
  };
  const doi = (nut: Element | null, f: (M: MayTuVan) => void) => {
    const M = new MayTuVan();
    f(M);
    M.S.nhap = 1;
    A.tuVan!.luu(M.S);
    veLai(nut);
  };
  const mua = () => {
    /* chặng đầu của lộ trình khách vừa chọn (vòng chấm 2: chọn B1 lên B2 mà địa chỉ là aptis-a2) */
    const XB = K().nay(),
      RB = XB.ex === ex && XB.goal && XB.now ? K().tinhCaThem(XB, m) : null,
      cid = (RB && RB.ok && RB.courses.length && RB.courses[0].id) || A.pathOf(ex)[0];
    if (cid) A.checkout(Object.assign({}, R && !R.cls && coMucThem(R) && RB && RB.ok ? RB.cart : {}, { items: [{ cid, plan: 'mo:' + m }] }, MK ? { mentor: MK.id } : {}));
  };
  const nut = (b: -1 | 1, dau: string, ten: string, tat: boolean) => (
    <button type="button" className="gx-pm" data-gxmo={b} aria-label={ten} disabled={tat} onClick={() => dat(ST[ST.indexOf(m) + b] || m)}>
      {dau}
    </button>
  );
  return (
    <div className="gx-mo" data-ex={ex} data-gm={gm || 0} data-sig={sig}>
      <div className="gx-moh">{nhan ? <div className="gx-eb">{nhan}</div> : <b>{U('gxMoT', 'Chọn số tháng học')}</b>}</div>
      {coKem ? (
        <div className="sh-seg gx-kem" role="radiogroup" aria-label={U('gxKemH', 'Cách học')}>
          {[false, true].map((k) => (
            <button key={String(k)} type="button" role="radio" data-gxkem={k ? 1 : 0} aria-checked={kemTu === k} onClick={() => datKemTu(k)}>
              {k ? U('gxKem1', 'Kèm Mentor') : U('gxKem0', 'Tự học')}
            </button>
          ))}
        </div>
      ) : null}
      {/* − và + đứng sát số tháng (thread audit 22/12/2026: nút nằm tận mép phải, xa con số) */}
      <ThanhKeo
        key={kem ? 'kem' : 'app'}
        q="gxmo"
        moc={ST}
        nay={m}
        chu={(v) => v + ' ' + U('gCcMonth', 'tháng')}
        nhan={U('gMoPick', 'Kéo để chọn số tháng')}
        vach={A.moMarks(ST, U('gCcMonth', 'tháng'), !!kem)}
        keo={dat}
        truoc={nut(-1, '−', U('gxMoLess', 'Bớt một tháng'), m <= ST[0])}
        sau={nut(1, '+', U('gxMoMore', 'Thêm một tháng'), m >= ST[ST.length - 1])}
      />
      <div id="gx-mo-info" aria-live="polite">
        {P ? (
          <div className="gx-moi">
            <div>
              {/* tháng lịch, như hạn thật khi mua (checkout.js) */}
              <p>{A.endLine(ex, m, gon && R0 ? A.moHet(R0, m, A.UI_TEXT!.gxMoEnd, A.UI_TEXT!.gxMoEndT) : U('gxMoEnd', 'Học tới {ngay}.', { kythi: ex, ngay: A.moEnd(m).toLocaleDateString('vi-VN') }))}</p>
              <p className="gx-fit">
                {gm && !gon ? A.moFit(m, N || { gm }) : null}
                {gm && m !== gm && !(kem && !kem.includes(gm)) ? (
                  <>
                    {' '}
                    <button type="button" className="b-link gx-mo-back" data-gxmo-to={gm} onClick={() => dat(gm)}>
                      {U('gxMoBack', 'Về {thang} tháng', { thang: gm })}
                    </button>
                  </>
                ) : null}
              </p>
              {kem ? (
                <p className="gx-fit">{MK ? MK.sub : A.uiTx('mtKemMoc', { ds: kem.join(', ') })}</p>
              ) : (
                ((h) => (!gon || A.campLive(ex).length || (m === gm && !/camp-l trong/.test(h)) ? <Html h={h} /> : null))(A.campLine(m, ex, (x) => A.monthPlan(x, ex)!.price, 'gxmo', '', true, (N || { gm: undefined }).gm))
              )}
            </div>
            <div className="gx-mop">
              {gm ? null : <small>{U('gxMoSum', 'Tổng {thang} tháng', { thang: m })}</small>}
              <Html h={A.campWas(m, ex, P.price)} />
              <b>{A.money(P.price + (MK ? MK.price : 0))}</b>
            </div>
          </div>
        ) : null}
      </div>
      {R && R.ok && !R.cls && coMucThem(R) ? (
        <div className="gx-add">
          <h4>
            {X.addTitle || 'Bạn muốn thêm gì không?'}
            <Html h={A.addonTipBtn ? A.addonTipBtn(R.exam) : ''} />
          </h4>
          <MucThemNua
            S={A.goalState!.get()}
            R={R}
            viec={{
              che: (c, o) => doi(o, (M) => M.xemCach(c)),
              tich: (id, co, o) => doi(o, (M) => M.themBot(id, co)),
              keo: (a, n) => doi(null, (M) => M.soLuong(a, n)),
              lop: (co, o) => doi(o, (M) => M.lop(co)),
            }}
          />
        </div>
      ) : null}
      <div className="gx-tot" id="gx-tot" data-add={them} aria-live="polite">
        {P ? (
          <>
            <span>
              {String(X.addAll || 'Tổng cộng')}
              {them > 0 ? <small>{String(X.addSum || '').replace('{gia}', A.money(them))}</small> : null}
            </span>
            <b>{A.money(P.price + them)}</b>
          </>
        ) : null}
      </div>
      <button type="button" className={`btn ${dam ? 'b-r gx-solid' : 'b-o'} gx-buy`} data-gxbuy={m} onClick={mua}>
        {MK ? U('gxBuyKem', 'Mua {thang} tháng kèm Mentor', { thang: m }) : U('gxBuy', 'Mua {thang} tháng', { thang: m })}
      </button>
      <p className="gx-sm gx-pack">{A.packNote(ex)}</p>
      {/* câu chung với trang thanh toán (UI_TEXT.noRefund) */}
      {hoan ? (
        <p className="gx-sm gx-norf">
          <Html h={hoan} />
        </p>
      ) : null}
    </div>
  );
}
/* Một chặng trong lưới các chặng (Học thử, Học phí) */
export function OChang({ c, i, hop, nho, chan, href }: { c: KhoaHoc; i: number; hop: boolean; nho: ReactNode; chan: ReactNode; href?: string }) {
  const ruot = (
    <>
      <span className="gx-lc-n">{i + 1}</span>
      <b>{U('gfLeg', 'Chặng {ten}', { ten: K().chang(c.id) })}</b>
      {hop ? <span className="tag t-grn">{U('gtFit', 'Trong lộ trình của bạn')}</span> : null}
      {nho}
      <span className="gx-lc-s">{chan}</span>
    </>
  );
  const cls = 'gx-lc' + (hop ? ' fit' : '');
  return href ? (
    <a className={cls} href={href}>
      {ruot}
    </a>
  ) : (
    <div className={cls}>{ruot}</div>
  );
}
