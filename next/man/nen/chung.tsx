import { useReducer, type CSSProperties, type ReactNode } from 'react';
import { A, chu, chuMua, type MaModule } from './app';
import { Html } from './html';
import { useDuLieu } from './man';

/* Mảnh dùng chung của các màn React. DauTrang, MoDau, KetQuaCau cùng thẻ, cùng class với A.pageHead, A.hz, A.fbSay (src/js) mà màn chưa chuyển còn dùng: đổi một bên thì đổi cả hai. */
export const Icon = ({ ve, s }: { ve: string; s?: number }) => <Html h={A.icon[ve](s)} />;
export function Be({ mood, s }: { mood: string; s?: number }) {
  useDuLieu();
  return <Html h={A.cam(mood, s)} />;
}
export const kieu = (o: Record<string, string | number>) => o as CSSProperties; /* biến CSS --x */
/* Màu riêng của biểu tượng từng mục, cùng một mục cùng màu ở menu và Trang chủ (A.mauMuc): CSS đọc biến --mi */
/* Nghĩa trên thẻ lật: "nghĩa · câu dịch ví dụ" thì nghĩa đứng riêng, câu dịch chữ nhỏ bên dưới (docs/10 mục 82) */
export function NghiaThe({ m }: { m: string }) {
  const i = m.indexOf(' · ');
  return i < 0 ? (
    <>{m}</>
  ) : (
    <>
      {m.slice(0, i)}
      <small className="ng-dich">{m.slice(i + 3)}</small>
    </>
  );
}
export const mauMuc = (icon: string) => {
  const m = A.mauMuc(icon);
  return m ? kieu({ '--mi': m }) : undefined;
};

/* Khối đầu trang (A.pageHead). Không kèm hình bé (anh 30/12/2026): góc màn đã có bé nổi. dau: vòng %, ảnh chủ đề */
export function DauTrang({
  dau,
  tren,
  ten,
  phu,
  ben,
  cls,
  tour,
}: {
  dau?: ReactNode;
  tren?: string;
  ten: ReactNode;
  phu?: ReactNode;
  ben?: ReactNode;
  cls?: string;
  tour?: string;
}) {
  return (
    <section className={'card ph' + (cls ? ' ' + cls : '')} data-tour-at={tour}>
      {dau}
      <div className="ph-tx">
        {tren ? <div className="eyebrow">{tren}</div> : null}
        <h2 className="ph-t">{ten}</h2>
        {phu ? <p className="ph-sub">{phu}</p> : null}
      </div>
      {ben ? <div className="ph-aside">{ben}</div> : null}
    </section>
  );
}
/* Khách mở trang con trên máy tính: thanh trên cùng là menu khách, không có tên trang, nên trang tự ghi một dòng tên kèm nút quay lại (không phải thẻ). Điện thoại và người đã đăng nhập thấy tên ở thanh trên */
export function TenTrangKhach({ ten, ve = [A.url.more(), 'Học thử'] }: { ten: string; ve?: [string, string] }) {
  if (!A.auth?.guest) return null;
  return (
    <div className="ten-khach flex items-center gap-3 max-759:hidden">
      <a className="ib" href={ve[0]} aria-label={'Quay lại ' + ve[1]}>
        <Icon ve="back" />
      </a>
      <b className="text-22 leading-[1.3]">{ten}</b>
    </div>
  );
}
/* Khối mở đầu có bé lớn (A.hz). khongBe: thẻ gọn (thẻ mục tiêu ở trang Khóa học) thì không kèm bé (anh 31/12/2026), nút chính sang bên phải. giua: đường bài học, vòng %...; nut: nút chính và nút phụ; hinh: thay bé (bậc thang); noi: lời bé; rong: phần chạy hết bề ngang khối */
export function MoDau({
  mood = 'happy',
  tren,
  ten,
  phu,
  giua,
  nut,
  hinh,
  noi,
  rong,
  cls,
  tour,
  tourBe,
  khongBe,
}: {
  mood?: string;
  tren?: ReactNode;
  ten: ReactNode;
  phu?: ReactNode;
  giua?: ReactNode;
  nut?: ReactNode;
  hinh?: ReactNode;
  noi?: ReactNode;
  rong?: ReactNode;
  cls?: string;
  tour?: string;
  tourBe?: string;
  khongBe?: boolean;
}) {
  const trong = khongBe && !hinh && !noi; /* không có gì bên phải: bỏ hẳn cột đó */
  return (
    <section className={'hz' + (cls ? ' ' + cls : '') + (trong ? ' hz-kb' : '')} data-tour-at={tour}>
      <div className="hz-tx pr-0 pl-9 py-8 flex flex-col justify-center items-start gap-3 min-w-0 max-640:px-4.5 max-640:py-5 max-640:gap-2.5">
        {tren ? <div className="hz-k flex flex-wrap items-center gap-y-2 gap-x-2.5 font-bold text-15 text-acI max-640:pr-22 max-640:text-14">{typeof tren === 'string' ? <span>{tren}</span> : tren}</div> : null}
        <h2 className="hz-t [&_small]:[font-size:.62em] [&_small]:font-bold [&_small]:text-ink2">{ten}</h2>
        {phu ? <p className="hz-s m-0 text-16 text-ink2 max-w-[100ch]">{phu}</p> : null}
        {giua}
        {nut ? <div className="hz-a flex flex-wrap items-center gap-3 mt-1.5 max-640:w-full max-640:gap-2">{nut}</div> : null}
      </div>
      {trong ? null : <div className="hz-be" data-tour-at={tourBe}>
        {noi ? <p className="hz-say relative self-center max-w-52.5 -mr-2.5 ml-0 mt-0 mb-15 px-4 py-3 rounded-18 [border-bottom-right-radius:4px] bg-card text-15 leading-[1.45] max-1100:hidden">{noi}</p> : null}
        {hinh || <Be mood={mood} s={180} />}
      </div>}
      {rong}
    </section>
  );
}
export const TenBe = () => (
  <b data-bname="" style={kieu({ '--bc': A.buddyInfo().color })}>
    {A.bName()}
  </b>
);
/* Một câu bé nói (A.line) */
export const CauBe = ({ kieu: k, hat = 0, n }: { kieu: string; hat?: number; n?: number }) => (
  <span data-line={k} data-seed={hat} data-n={n}>
    {A.lineText(k, hat, n)}
  </span>
);
/* Lời của bé: đổi bé hay đổi tên là đổi chữ ngay (buddy.js tìm theo data-line, data-bname) */
export function LoiBe({ kieu: k, hat = 0 }: { kieu: string; hat?: number }) {
  useDuLieu();
  return (
    <>
      <TenBe />
      {': '}
      <CauBe kieu={k} hat={hat} />
    </>
  );
}
/* Kết quả một câu (A.fbSay): dòng đúng sai trước, lời bé sau */
export function KetQuaCau({ dung, hat, children }: { dung: boolean; hat: number; children: ReactNode }) {
  return (
    <div className={`fb ${dung ? 'ok' : 'no'} fbs`} role="status">
      <div className="fbs-res">
        <Icon ve={dung ? 'check' : 'x'} s={18} /> {children}
      </div>
      <div className="fbs-say flex gap-2.5 items-center [&_p]:m-0 [&_p]:leading-[1.45] [&_p]:font-medium">
        <Be mood={dung ? 'ok' : 'sad'} s={32} />
        <p>
          <LoiBe kieu={dung ? 'ok' : 'tease'} hat={hat} />
        </p>
      </div>
    </div>
  );
}
/* Nút tốc độ đọc: util.js tự nghe nút data-ttsspd */
export function TocDoDoc({ cls }: { cls?: string }) {
  return A.tts.ok ? <Html h={A.tts.speedBtn(cls)} /> : null;
}
/* Lọc độ khó: chỉ hiện khi danh sách có từ hai mức */
export function LocDoKho<T>({ ds, muc, dang, doi }: { ds: T[]; muc: (x: T) => string; dang: string; doi: (k: string, nut: Element) => void }) {
  const dem: Record<string, number> = { all: ds.length };
  ds.forEach((x) => {
    const k = A.diff(muc(x)).key;
    dem[k] = (dem[k] || 0) + 1;
  });
  const L = ([['all', 'Tất cả']] as [string, string][]).concat(A.DIFFS.filter((d) => dem[d[0]]));
  return L.length > 2 ? (
    <div className="filters m-0" role="group" aria-label="Độ khó">
      {L.map(([k, t]) => (
        <button key={k} data-diff={k} aria-pressed={dang === k} onClick={(e) => doi(k, e.currentTarget)}>
          {t + ' '}
          <small>{dem[k]}</small>
        </button>
      ))}
    </div>
  ) : null;
}

/* Ảnh trong kho từ vựng, nghe chép: bản thu nhỏ trước, hỏng thì ảnh gốc, vẫn hỏng thì ẩn. Không phải địa chỉ ảnh (emoji) thì viết ra chữ */
export function AnhKho({ u, w, cls, alt = '' }: { u: string; w: number; cls?: string; alt?: string }) {
  if (!u) return null;
  if (!/[/.]/.test(u)) return <span className={'anh-chu' + (cls ? ' ' + cls : '')}>{u}</span>;
  return (
    <img
      key={u}
      className={cls}
      src={A.anhNho(u, w)}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={(e) => {
        const o = e.currentTarget;
        if (o.src !== u && !o.dataset.goc) {
          o.dataset.goc = '1';
          o.src = u;
        } else o.style.visibility = 'hidden';
      }}
    />
  );
}

const linkKhoa = () => (A.url.goal ? A.url.goal(A.startExam()) : A.url.courses());
/* Biểu tượng trước chữ mua: giỏ hàng, hoặc bong bóng chat khi nút đang là Liên hệ tư vấn viên (logo Zalo chỉ dành cho nút mở Zalo, anh 30/12/2026). hoi = false: nút không hỏi tư vấn viên thì bỏ biểu tượng */
export const IcMua = ({ s, hoi = true }: { s: number; hoi?: boolean }) => (A.muaOn() ? <Icon ve="cart" s={s} /> : hoi ? <Icon ve="chat" s={s} /> : null);
/* Thẻ kết quả cuối một bài */
export function CuoiBai({ dung, moc, ten, giua, children }: { dung: number; moc: [string, string]; ten: string; giua?: ReactNode; children: ReactNode }) {
  return (
    <section className="card pad flex flex-col items-center gap-3 text-center">
      <Be mood={moc[0]} s={96} />
      <h2>{ten}</h2>
      <p className="bd-tease italic text-14 opacity-85 mt-1">
        <LoiBe kieu={moc[1]} hat={dung} />
      </p>
      {giua}
      <div className="chips">{children}</div>
    </section>
  );
}
export { linkKhoa };
/* Công tắc Đọc khi chọn (src/js/doc-chon.js): trên câu hỏi, cuối mục lục bài học, Hồ sơ */
export function CongTacDoc({ xong }: { xong?: () => void }) {
  const [, ve] = useReducer((n: number) => n + 1, 0);
  if (!A.docChon.chung()) return null;
  return (
    <button
      type="button"
      className="switch sw-doc"
      role="switch"
      data-docchon=""
      aria-checked={A.docChon.bat()}
      onClick={() => {
        A.docChon.doi();
        ve();
        if (xong) xong();
      }}
    >
      <span className="sw-l">{chu('docChonL', 'Đọc khi chọn')}</span>
      <span className="sw" aria-hidden="true">
        <i />
      </span>
    </button>
  );
}

/** Đích của mọi con đường (Trang chủ, Lộ trình, Khóa học, Tiến độ): logo trung tâm. Lá cờ chỉ dành cho mốc giữa đường. `nen`: lót nền trắng khi đứng trên nền đậm */
export function LogoDich({ s, nen }: { s: number; nen?: boolean }) {
  return <img src="assets/favicon.png" width={s} height={s} alt="" className={'block flex-none' + (nen ? ' rounded-full bg-white p-px' : '')} />;
}
