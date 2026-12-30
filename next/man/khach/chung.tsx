import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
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
  A.dien(A.uiRaw(k) || d, v);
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
export const NutZalo = ({ cls = 'btn b-r', chu, bam }: { cls?: string; chu: string; bam?: () => void }) => (
  <button type="button" className={cls} data-gfzalo="" onClick={bam || (() => A.zaloAsk(K().tomTat(K().nay())))}>
    <Icon ve={cls.includes('b-link') ? 'zalo' : 'chat'} s={16} />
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
    <div className="gx-stg grid grid-cols-[minmax(0,1fr)_auto] [align-items:end] gap-3.5 max-759:grid-cols-[minmax(0,1fr)_188px] max-759:gap-2" data-stg={c} data-fix={loi ? '1' : undefined} ref={goc}>
      <div className="gx-stbe flex flex-col items-end gap-1.5 pb-7 min-w-0 max-759:pb-3 cursor-pointer" onClick={() => A.assistOpen && A.assistOpen()}>
        <div className="gx-obub [&_p]:mx-0 [&_p]:mt-0.5 [&_p]:mb-0 gx-pop" aria-live="polite" ref={bong}>
          <TenBe />
          <p>{loi || U(L[k][2], L[k][3])}</p>
        </div>
        <div className="gx-oart flex-none leading-[0] max-759:[&_svg]:w-21 max-759:[&_svg]:h-21">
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
    const gio = Object.assign({}, R && !R.cls && coMucThem(R) && RB && RB.ok ? RB.cart : {}, { items: [{ cid, plan: 'mo:' + m }] }, MK ? { mentor: MK.id } : {});
    if (!A.muaOn()) {
      /* tạm tắt mua: nhắn tư vấn viên kèm gói đang chọn và những câu khách đã trả lời ở phần tư vấn */
      const T = XB.ex === ex && XB.goal ? K().tomTat(XB) : null,
        goi = String((A.UI_TEXT || {}).zsMo || '').split('{')[0]; /* câu "mình đang xem gói..." đã nằm trong lời đăng ký */
      return A.muaHoi(gio, T ? [T.ask, ...(T.lines || []).filter((x) => !goi || !x.startsWith(goi))] : []);
    }
    if (cid) A.checkout(gio);
  };
  const nut = (b: -1 | 1, dau: string, ten: string, tat: boolean) => (
    <button type="button" className="gx-pm w-10 h-10 rounded-12 border-[1.5px] border-line bg-card text-ink [font:600_20px/1_inherit] cursor-pointer disabled:opacity-40 disabled:cursor-default" data-gxmo={b} aria-label={ten} disabled={tat} onClick={() => dat(ST[ST.indexOf(m) + b] || m)}>
      {dau}
    </button>
  );
  return (
    <div className="gx-mo flex flex-col gap-1.5" data-ex={ex} data-gm={gm || 0} data-sig={sig}>
      <div className="gx-moh flex items-center justify-between gap-2.5">{nhan ? <div className="gx-eb">{nhan}</div> : <b>{U('gxMoT', 'Chọn số tháng học')}</b>}</div>
      {coKem ? (
        <div className="sh-seg flex mx-0 mt-2 mb-3.5 [&_button]:flex-1" role="radiogroup" aria-label={U('gxKemH', 'Cách học')}>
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
          <div className="gx-moi flex justify-between gap-3 items-start mt-1">
            <div>
              {/* tháng lịch, như hạn thật khi mua (checkout.js) */}
              <p>{A.endLine(ex, m, gon && R0 ? A.moHet(R0, m, A.UI_TEXT!.gxMoEnd, A.UI_TEXT!.gxMoEndT) : U('gxMoEnd', 'Học tới {ngay}.', { kythi: ex, ngay: A.moEnd(m).toLocaleDateString('vi-VN') }))}</p>
              <p className="gx-fit">
                {gm && !gon ? A.moFit(m, N || { gm }) : null}
                {gm && m !== gm && !(kem && !kem.includes(gm)) ? (
                  <>
                    {' '}
                    <button type="button" className="b-link ml-1 [font-size:inherit] p-0" data-gxmo-to={gm} onClick={() => dat(gm)}>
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
            <div className="gx-mop text-right flex-none">
              {gm ? null : <small>{U('gxMoSum', 'Tổng {thang} tháng', { thang: m })}</small>}
              <Html h={A.campWas(m, ex, P.price)} />
              <b>{A.money(P.price + (MK ? MK.price : 0))}</b>
            </div>
          </div>
        ) : null}
      </div>
      {R && R.ok && !R.cls && coMucThem(R) ? (
        <div className="gx-add mx-0 mt-3.5 mb-1">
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
      <div className="gx-tot [&:empty]:hidden flex justify-between items-center gap-3 mx-0 mt-2 mb-1 text-15 [&_small]:block [&_small]:text-13 [&_small]:text-faint [&_b]:text-20" id="gx-tot" data-add={them} aria-live="polite">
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
      <button type="button" className={`btn ${dam ? 'b-r gx-solid' : 'b-o'} gx-buy mt-2`} data-gxbuy={m} onClick={mua}>
        {A.muaOn() ? null : (
          <>
            <Icon ve="chat" s={18} />{' '}
          </>
        )}
        {MK ? U('gxBuyKem', 'Mua {thang} tháng kèm Mentor', { thang: m }) : U('gxBuy', 'Mua {thang} tháng', { thang: m })}
      </button>
      <p className="gx-sm mt-2">{A.packNote(ex)}</p>
      {/* câu chung với trang thanh toán (UI_TEXT.noRefund) */}
      {hoan ? (
        <p className="gx-sm gx-norf">
          <Html h={hoan} />
        </p>
      ) : null}
    </div>
  );
}
const gocCua = (c: KhoaHoc) => c.altOf || c.id;
/* Mỗi thẻ chặng một màu sáng riêng (anh 30/12/2026): [nền thẻ, màu nút và nhãn]. Hai tốc độ của cùng một chặng đứng cạnh nhau nên lấy hai màu gần nhau.
   Màu nút trên chữ trắng, chữ màu trên nền trắng đều từ 4.5:1 trở lên */
const MAU_CHANG = [
  ['#FFE6D1', '#B8480A'],
  ['#FFF0B3', '#955600'],
  ['#D8F5DE', '#15703A'],
  ['#D6EDFF', '#0B5CAD'],
  ['#E8E0FF', '#5B2DB3'],
  ['#FFDFEB', '#B0245F'],
];
/* Lưới thẻ chặng: máy tính mỗi cột một chặng, mỗi hàng một tốc độ; máy tính bảng mỗi hàng một chặng; điện thoại một cột.
   Các chặng không đủ số tốc độ như nhau thì xếp lần lượt */
export function LuoiChang({ duong, children }: { duong: KhoaHoc[]; children: ReactNode }) {
  const dem: Record<string, number> = {};
  duong.forEach((c) => {
    dem[gocCua(c)] = (dem[gocCua(c)] || 0) + 1;
  });
  const so = Object.values(dem),
    deu = so.length > 1 && so.length < 5 && so.every((n) => n === so[0]);
  return (
    <div className={'gx-legc' + (deu ? ' cot' : '')} style={{ '--cot': so.length, '--hang': so[0] } as CSSProperties}>
      {children}
    </div>
  );
}
/* Một chặng: tên chặng, tốc độ, nội dung, một nút. href: cả thẻ là một liên kết (nút chỉ là hình) */
export function OChang({ c, i, hop, nho, chan, href }: { c: KhoaHoc; i: number; hop: boolean; nho: ReactNode; chan: ReactNode; href?: string }) {
  const [nen, dam] = MAU_CHANG[i % MAU_CHANG.length]!,
    co2 = A.COURSES.some((x) => x.altOf === gocCua(c)) /* chặng chỉ có một chương trình thì không ghi tốc độ */,
    tocDo = co2 ? ((G().paceOptions || []).find((x) => x[0] === A.speedOf(c)) || [])[1] : '',
    ruot = (
      <>
        <span className="flex flex-wrap items-center gap-1.5">
          {tocDo ? <span className="gx-lnh">{U('gfLegSp', 'Tốc độ {ten}', { ten: tocDo })}</span> : null}
          {hop ? (
            <span className="gx-lnh dam">
              <Icon ve="check" s={13} />
              {U('gtFit', 'Trong lộ trình')}
            </span>
          ) : null}
        </span>
        <b className="text-22 leading-[1.25] font-bold">{U('gfLeg', 'Chặng {ten}', { ten: A.stageRange(c) || K().chang(c.id) })}</b>
        {nho}
        <span className="mt-auto pt-2.5 flex items-center gap-x-3 gap-y-2 flex-wrap">{chan}</span>
      </>
    ),
    mau = { '--lt': nen, '--ld': dam } as CSSProperties;
  return href ? (
    <a className="gx-lc" style={mau} href={href}>
      {ruot}
    </a>
  ) : (
    <div className="gx-lc" style={mau}>
      {ruot}
    </div>
  );
}
