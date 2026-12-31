import type { ReactNode } from 'react';
import { A } from './app';
import { Be, Icon } from './chung';
import { Html } from './html';
import { useChan } from './man';
import { BangNoi } from './khung-de';
import { useNhip, type May } from './may';

/* Mảnh dùng chung của màn làm đề luyện và thi thử */
/* Thẻ câu hỏi: thuộc tính cho A.rl (rl.js) biết câu nào, liên quan đoạn nào. list null: không gợi ý (đang thi) */
export const theCau = (i: number | string, list?: number[] | null) => ({ 'data-rlq': i, 'data-rlp': list ? list.join(',') : undefined, tabIndex: -1 });
/* Khung chứa bài đọc và câu hỏi: điện thoại hiện một trong hai */
export const khungDoc = (K: string) => ({ 'data-rlwrap': K, 'data-rlt': A.rl.dang(K) });
export const cot = (px: number) => ({ gridTemplateColumns: `minmax(0,${px}px)`, justifyContent: 'center' });

/* Nút Đánh dấu xem lại (A.rl.flagBtn) */
export const NutDanhDau = ({ ma, bat, bam }: { ma: string | number; bat: boolean; bam: () => void }) => (
  <button type="button" className="rp-btn rl-flag" data-flag={ma} aria-pressed={bat} title="Đánh dấu để xem lại trước khi nộp" onClick={bam}>
    <Icon ve="mark" s={14} />
    <span>{bat ? 'Đã đánh dấu' : 'Đánh dấu'}</span>
  </button>
);
/* Các phương án A, B, C, D. dung: đáp án đúng (chỉ đưa khi đã chấm), chon: phương án đang chọn */
export function PhuongAn({
  opts,
  chon,
  dung,
  cls,
  khoa,
  bam,
  loa,
}: {
  opts: string[];
  chon?: number | null;
  dung?: number;
  cls?: string;
  khoa: (k: number) => Record<string, string>;
  bam: (k: number) => void;
  loa?: (o: string) => string; /* hình loa cuối ô (doc-chon.js), chỉ ở màn học */
}) {
  const cham = dung != null;
  return (
    <div className={'opts' + (cls ? ' ' + cls : '')}>
      {opts.map((o, k) => (
        <button
          key={k}
          className={'opt ' + (cham ? (k === dung ? 'good' : chon === k ? 'bad' : '') : chon === k ? 'sel' : '')}
          {...khoa(k)}
          disabled={cham && !(loa && loa(o)) /* chấm xong vẫn bấm nghe lại được ô có hình loa */}
          onClick={() => bam(k)}
        >
          <span className="key">{'ABCD'[k]}</span>
          <span>{o}</span>
          {loa ? <Html h={loa(o)} /> : null}
        </button>
      ))}
    </div>
  );
}
/* Nút nghe và dòng chữ bên cạnh */
export function ONghe({
  ma,
  dang,
  nhan,
  ten,
  khoa,
  hinh,
  ben,
  bam,
  children,
}: {
  ma: string | number;
  dang: boolean;
  nhan: string;
  ten: string;
  khoa?: boolean;
  hinh?: string; /* icon khác khi đang phát */
  ben?: ReactNode;
  bam: () => void;
  children: string;
}) {
  return (
    <div className="audio">
      <button className={'play' + (dang ? ' on' : '')} data-play={ma} disabled={khoa} aria-label={nhan} onClick={bam}>
        <Icon ve={hinh || (dang ? 'stop' : 'play')} />
      </button>
      {ben}
      <div className="meta">
        <b>{ten}</b>
        {children}
      </div>
    </div>
  );
}
/* Thanh đầu bài: nút thoát (hỏi trước khi bài đang chạy giờ), tên đề, phần giữa, nút Phản ánh */
export function ThanhDe({
  ve,
  nhan,
  chan,
  chanTen,
  tren,
  ten,
  baoLoi,
  children,
}: {
  ve: string;
  nhan: string;
  chan?: string;
  chanTen?: string;
  tren: string;
  ten: string;
  baoLoi: Record<string, unknown>;
  children?: ReactNode;
}) {
  useChan(chan || null); /* Quay lại của trình duyệt, Tải lại bản mới cũng hỏi, không chỉ nút thoát */
  return (
    <header className="exam-bar">
      <div className="row" style={{ gap: 12 }}>
        <a className="ib" href={ve} aria-label={nhan} data-guard={chan} data-guard-title={chan && chanTen}>
          <Icon ve="back" />
        </a>
        <div>
          <div className="eyebrow">{tren}</div>
          <b>{ten}</b>
        </div>
      </div>
      {children}
      <Html h={A.coChuBtn('de')} />
      <Html h={A.reportBtn(baoLoi, 'bar')} />
    </header>
  );
}
/* Đồng hồ trên thanh đầu bài */
export function GioLam({ M, con, thap, tong, chu: c }: { M: May; con: () => number; thap: number; tong?: number /* giây của cả phần: có thì máy tính hiện vòng giờ */; chu?: string }) {
  useNhip(M);
  return (
    <div className={'timer' + (con() <= thap ? ' low' : '')} role="timer">
      <Icon ve="clock" s={20} />{' '}
      {tong ? (
        <svg className="vong" viewBox="0 0 36 36" aria-hidden="true">
          <circle cx="18" cy="18" r="15" pathLength="1" />
          <circle cx="18" cy="18" r="15" pathLength="1" strokeDasharray={`${Math.min(1, con() / tong)} 1`} />
        </svg>
      ) : null}
      <span>
        <span id="tleft">{A.fmt(con())}</span>
        {c ? <small>{c}</small> : null}
      </span>
    </div>
  );
}
/* Các phần của đề trên thanh đầu bài: số thứ tự, xong thì dấu tích */
export function BuocThi({ ten, nay }: { ten: string[]; nay: number }) {
  return (
    <div className="mk-steps flex items-center gap-1.5 flex-wrap ml-auto mr-3 max-860:order-3 max-860:w-full max-860:m-0 max-480:[&:has(>.mk-step:nth-of-type(5))]:gap-1 max-480:[&:has(>.mk-step:nth-of-type(5))]:flex-nowrap max-480:[&:has(>.mk-step:nth-of-type(5))]:overflow-x-auto max-480:[&:has(>.mk-step:nth-of-type(5))]:[scrollbar-width:none] max-480:[&:has(>.mk-step:nth-of-type(5))]:min-w-0">
      {ten.map((t, i) => [
        i ? <i key={'s' + i} className="w-2.5 h-0.25 bg-line2 max-860:hidden" /> : null,
        <span key={i} className={'mk-step' + (i === nay ? ' on' : i < nay ? ' done' : '')}>
          {i < nay ? <Icon ve="check" s={13} /> : null}
          {(i < nay ? '' : i + 1) + ' ' + t}
        </span>,
      ])}
    </div>
  );
}
/* Lời thoại, câu mẫu gập lại */
export const XemThem = ({ ten, mo, children }: { ten: string; mo?: boolean; children: ReactNode }) => (
  <details className="mk-tr" open={mo}>
    <summary>{ten}</summary>
    {children}
  </details>
);
export const CauMau = ({ chu }: { chu?: string }) =>
  chu ? (
    <XemThem ten="Xem câu trả lời mẫu">
      <div className="transcript">{chu}</div>
    </XemThem>
  ) : null;
/* Bài mẫu, dàn ý phần Viết */
export const BaiMau = ({ ten = 'Bài mẫu / dàn ý', chu, children }: { ten?: string; chu?: string; children?: ReactNode }) => (
  <div className="card pad stack">
    <b>{ten}</b>
    <p style={{ whiteSpace: 'pre-line', fontSize: 15, lineHeight: 1.7 }}>{chu}</p>
    {children}
  </div>
);
/* Câu hỏi phần Nói: câu hỏi, các lựa chọn của tình huống, gợi ý triển khai */
export type CauNoi = { q: string; part?: string; prep?: number; lim: number; mind?: string[]; options?: string[]; follow?: string[]; sample?: string; img?: string };
/* Ảnh của câu hỏi ("~/tên file": kho của đề, A.tep) */
export const AnhDe = ({ src }: { src?: string }) =>
  src ? (
    <div className="pic pic-img">
      <img src={A.anhNho(A.tep(src), 1080)} alt="" loading="lazy" />
    </div>
  ) : null;
/* Nhiều vế ngắn cạnh nhau (giờ chuẩn bị, giờ nói): hết chỗ thì xuống dòng nguyên cả vế, không để dấu chấm treo cuối dòng */
export const CacVe = ({ ve }: { ve: (string | undefined)[] }) => (
  <small className="flex flex-wrap gap-x-3 text-14 text-mute">
    {ve.filter(Boolean).map((x, i) => (
      <span key={i}>{x}</span>
    ))}
  </small>
);
export function DeNoi({ s, nhan, phu, moRong, children }: { s: CauNoi; nhan?: string; phu?: string[]; moRong?: boolean; children?: ReactNode }) {
  return (
    <section className="kd-trai kd-de noi">
      <div className="flex items-center gap-3">
        <Be mood="happy" s={60} />
        <div className="min-w-0">
          <b className="block text-15 font-semibold leading-[1.3]">{(nhan || '').split(' · ').slice(0, 2).join(' · ') || (s.mind ? 'Chủ đề' : s.options ? 'Tình huống' : 'Giám khảo hỏi')}</b>
          {phu ? <CacVe ve={[...(nhan || '').split(' · ').slice(2), ...phu]} /> : null}
        </div>
      </div>
      <h2 className="say m-0 text-21 font-semibold leading-[1.4] whitespace-pre-line">{s.q}</h2>
      <AnhDe src={s.img} />
      {s.options ? (
        <>
          <ol className="m-0 p-0 list-none flex flex-col gap-2">
            {s.options.map((o, i) => (
              <li key={i} className="flex gap-2.5 px-3.5 py-2.5 rounded-12 bg-card text-15">
                <b>{i + 1 + '.'}</b>
                {o}
              </li>
            ))}
          </ol>
          <p className="m-0 text-14 text-ink2">Bạn chọn giải pháp tốt nhất, giải thích lý do chọn và lý do không chọn hai giải pháp còn lại.</p>
        </>
      ) : null}
      {s.mind ? (
        <div className="flex flex-col gap-2">
          <b className="text-14 font-semibold">Gợi ý triển khai</b>
          <ol className="m-0 p-0 list-none flex flex-col gap-2">
            {s.mind.map((x, i) => (
              <li key={i} className="px-3.5 py-2.5 rounded-12 bg-card text-15">
                {x}
              </li>
            ))}
          </ol>
        </div>
      ) : null}
      {s.mind && s.follow && moRong ? (
        <div className="text-14">
          <b>Câu hỏi mở rộng (giám khảo có thể hỏi thêm)</b>
          <ul className="mk-ul">
            {s.follow.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </div>
      ) : null}
      {children}
    </section>
  );
}
/* Bảng nói theo đồng hồ của đề luyện một kỹ năng và đề thi VSTEP. chuanBi: số giây chuẩn bị còn áp dụng (0: nói luôn) */
export function ThanhNoi({
  M,
  sp,
  chuanBi,
  lim,
  children,
}: {
  M: May & { noi: () => void };
  sp: () => { phase: string; time: number; cut?: 1 } | null;
  chuanBi: () => number;
  lim: number;
  children?: ReactNode;
}) {
  useNhip(M, 'go');
  const x = sp(),
    cb = chuanBi(),
    ph = x ? x.phase : cb ? 'prep' : 'ready',
    giay = () => {
      const y = sp();
      return y ? y.time : chuanBi() || lim;
    };
  const nut = ph === 'prep' ? (x ? 'Bỏ qua chuẩn bị' : 'Bắt đầu chuẩn bị') : ph === 'speak' ? 'Dừng' : ph === 'end' ? 'Nói lại' : 'Bắt đầu nói';
  const nhac =
    ph === 'prep' && x
      ? 'Đang chuẩn bị, ghi nhanh ý chính…'
      : ph === 'speak'
        ? 'Đang tính giờ nói…'
        : ph === 'end'
          ? x!.cut
            ? 'Đã dừng. Bạn bấm nút bên dưới để sang câu sau.'
            : 'Hết giờ rồi! Bạn bấm nút bên dưới để sang câu sau.'
          : 'Bấm để bắt đầu.';
  return (
    <BangNoi
      M={M}
      id="sclock"
      con={giay}
      tong={ph === 'prep' ? cb || (x ? x.time : 0) : lim}
      pha={ph === 'prep' ? (x ? 'chuan-bi' : 'cho') : ph === 'speak' ? 'noi' : ph === 'end' ? 'xong' : 'cho'}
      nut={nut}
      nhac={nhac}
      bam={M.noi}
      ma={{ 'data-act': 'spk' }}
    >
      {children}
    </BangNoi>
  );
}
