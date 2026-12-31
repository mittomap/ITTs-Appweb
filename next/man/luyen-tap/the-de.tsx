import { useEffect, useRef, type ReactNode } from 'react';
import { A } from '../nen/app';
import { Icon } from '../nen/chung';
import { Html } from '../nen/html';

/* Mảnh chung của hai danh sách đề: Luyện tập, Thi thử */
/* Thẻ đề (anh 22/12/2026: "thiết kế thiếu cân đối quá"; docs/10 mục 9). Hàng 1: biểu tượng, loại đề, bên phải chỉ có trạng thái (đang làm, điểm cao nhất);
   tiêu đề; mô tả; một dòng số liệu; một nút. khoa: đề chưa mở với người này, bấm cả thẻ thì tới đường mua khóa của kỳ thi */
export function TheDe({
  id,
  ky,
  khoa,
  tam,
  cls,
  tour,
  hinh,
  loai,
  gon,
  dang,
  goi,
  tt,
  ten,
  ta,
  so,
  xem,
  chan,
}: {
  id: string;
  ky: string;
  khoa: boolean;
  tam?: boolean; /* cả kỳ thi đang tạm khóa đề (A.deTam): không mời mua */
  cls?: string;
  tour?: string;
  hinh: ReactNode;
  loai: string;
  gon?: boolean; /* Luyện tập (anh 31/12/2026: "bỏ hết mấy từ nghe, viết, nói, chỉ icon là đủ"): không viết loại đề, tên bài nằm cạnh biểu tượng; loại đề còn khi rê chuột và cho trình đọc màn hình */
  dang: boolean;
  goi?: boolean; /* đề nên làm trước: nhãn nhỏ thay chỗ trạng thái khi thẻ chưa có trạng thái nào */
  tt: string;
  ten: string;
  ta?: string;
  so: (string | false | null | undefined)[];
  xem?: string; /* link xem lại bài đã nộp */
  chan: ReactNode;
}) {
  return (
    <article
      className={['test-card', cls, khoa && 'g-locked'].filter(Boolean).join(' ')}
      data-tour-at={tour}
      {...(khoa && !tam ? { 'data-testbuy': ky, role: 'button', tabIndex: 0 } : {})}
    >
      <div className={'tc-top flex items-center min-h-8 ' + (gon ? 'gon flex-wrap gap-x-2.5 gap-y-2' : 'gap-2')}>
        {gon ? (
          <>
            <span role="img" aria-label={loai} title={loai}>
              {hinh}
            </span>
            <h3 title={ten}>{ten}</h3>
          </>
        ) : (
          <>
            {hinh}
            <span className="text-13 font-semibold text-ink2 [min-width:min-content]">{loai}</span>
          </>
        )}
        {tt ? <span className={'tc-st ' + (dang ? 'on' : 'ok')}>{tt}</span> : goi ? <span className="tc-st goi">{A.uiTx('hzTestK')}</span> : null}
      </div>
      {gon ? null : <h3 title={ten}>{ten}</h3>}
      {ta ? <p title={ta}>{ta}</p> : null}
      <div className="tc-facts flex flex-wrap mt-auto pt-2.5 text-13 font-semibold text-ink2 [&_span:has(+.tag)]:mr-2">
        {so.filter(Boolean).map((x, i) => (
          <span key={i}>{x}</span>
        ))}
        {xem ? (
          <a className="ml-auto text-ink underline [text-underline-offset:3px]" href={xem}>
            {A.uiTx('tcView')}
          </a>
        ) : null}
      </div>
      {khoa && tam ? (
        <p className="g-lock-l flex items-center gap-1.5 mx-0 mt-auto mb-0 pt-2 text-[13.5px] font-semibold text-mute [&_svg]:flex-none">
          <Icon ve="lock" s={15} />
          <span>{A.uiTx('modTam')}</span>
        </p>
      ) : khoa ? (
        <Html h={A.guestLockLine(0, ky)} />
      ) : <div className="tc-acts flex items-center gap-3">{chan}</div>}
    </article>
  );
}
/* Dòng đầu trang khi kỳ thi đang tạm khóa đề (RULES.deTam) */
export function TamKhoa({ ky }: { ky: string }) {
  return (
    <p className="muted g-try flex gap-2 items-center m-0 text-14" role="status" data-tam={ky}>
      <Icon ve="lock" s={15} />
      <span>{A.uiTx('deTamS', { ky })}</span>
    </p>
  );
}
/* Một nhóm đề theo đầu ra. Chưa có khóa còn hạn của kỳ thi: đề mở, thêm 2 đề khóa, còn lại gộp thành dòng "+N" (A.guestTrim) */
export function NhomDe<T extends { id: string }>({
  loai,
  ky,
  ten,
  phu,
  moTa,
  ds,
  hien,
  the,
  them,
}: {
  loai: 'p' | 'm';
  ky: string;
  ten: string;
  phu: string;
  moTa?: string; /* câu dài về nhóm: đặt dưới tên nhóm, không ép tên nhóm trên điện thoại */
  ds: T[];
  hien?: number; /* chỉ hiện chừng này đề, còn lại có nút Xem đủ */
  the: (x: T) => ReactNode;
  them?: ReactNode;
}) {
  const g = A.guestTrim(ds, (x) => A.deTam(ky) || A.guestCan(loai, x.id) || A.testDone(loai, x.id)),
    khach = g.show !== ds,
    L = khach || hien == null ? g.show : ds.slice(0, hien);
  return (
    <section className="stack" style={{ '--n': Math.max(1, Math.min(ds.length, 3)) } as object}>
      <div className="sec-h">
        <h2>{ten}</h2>
        <span className="muted" style={{ fontSize: 14 }}>
          {phu && ds.length === 1 ? phu.replace(/ · $/, '') : phu + ds.length + ' đề'}
        </span>
      </div>
      {moTa ? (
        <p className="muted" style={{ margin: 0 }}>
          {moTa}
        </p>
      ) : null}
      {L.length ? <div className="luoi g-auto grid-cols-[repeat(auto-fill,minmax(min(260px,100%),1fr))]">{L.map(the)}</div> : null}
      {khach ? <Html h={A.guestMore(g.more, '', '', ky, !L.length)} /> : null}
      {khach ? null : them}
    </section>
  );
}
/* Hàng tab theo kỳ thi, dùng chung cho Luyện tập (p) và Thi thử (m): mỗi kỳ thi một địa chỉ, chỉ hiện khi học viên mở được từ hai kỳ thi */
const TAB = {
  p: { de: () => A.PRACTICE as { id: string }[], ve: (e: string) => A.url.kho(e), goc: A.url.practice(), ten: 'prKho', nhom: 'prKhoAria', khong: 'prKhoNo' },
  m: { de: () => A.MOCKS as { id: string }[], ve: (e: string) => A.url.khoThi(e), goc: A.url.mocks(), ten: 'mkKho', nhom: 'mkKhoAria', khong: 'mkKhoNo' },
};
let vuaBam = false; /* vừa bấm một tab: vẽ xong thì trả con trỏ bàn phím về tab đang mở */
/* thieu: kỳ thi ghi trên link mà người này không mở được */
export function TabKho({ loai, ky, thieu }: { loai: 'p' | 'm'; ky: string; thieu?: string }) {
  const L = TAB[loai],
    ds = A.testExams(L.de()),
    ten = A.uiTx(L.ten, { kythi: ky });
  useEffect(() => {
    if (ds.length > 1) A.datTieuDe(ten); /* lịch sử trình duyệt phân biệt được từng tab */
  }, [ten]);
  const hang = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!vuaBam) return;
    vuaBam = false;
    hang.current?.querySelector<HTMLElement>('[aria-current=page]')?.focus({ preventScroll: true });
  }, [ky]);
  return (
    <>
      {/* khách tới từ Học thử: tên trang và lối về, vì thanh trên của khách không ghi tên trang (docs/10 mục "Một màn một khung") */}
      {A.auth?.guest ? (
        <div className="flex flex-col items-start" data-kdkhach="">
          <a className="inline-flex items-center gap-1.5 min-h-11 text-15 font-semibold text-ink2 no-underline" href="#/hoc-thu">
            <Icon ve="back" s={16} />
            {A.uiTx('kdKhachVe')}
          </a>
          <h2 className="gx-h2 m-0">{A.uiTx(loai === 'p' ? 'kdKhachP' : 'kdKhachM')}</h2>
        </div>
      ) : null}
      {ds.length > 1 ? (
        <div className="pr-khod">
          <nav ref={hang} className="sh-seg pr-kho max-w-full max-560:flex max-560:flex-1 max-560:min-w-0 max-560:rounded-18" data-tour-at="kho" aria-label={A.uiTx(L.nhom)}>
            {ds.map((e) => (
              <a key={e} data-ex={e} href={L.ve(e)} aria-current={ky === e ? 'page' : undefined} onClick={() => (vuaBam = ky !== e)}>
                <span>
                  {/* điện thoại: trang đã là Luyện tập / Thi thử nên tab chỉ còn tên kỳ thi, đọc màn hình vẫn đủ câu */}
                  {A.uiTx(L.ten, { kythi: e })
                    .split(e)
                    .flatMap((x, i) => (i ? [e, x ? <span key={i} className="kho-chu">{x}</span> : ''] : [x ? <span key={i} className="kho-chu">{x}</span> : '']))}
                </span>{' '}
                <i>{L.de().filter((x) => A.examOf(x) === e).length}</i>
              </a>
            ))}
          </nav>
        </div>
      ) : null}
      {thieu ? (
        <p className="muted g-try flex gap-2 items-center m-0 text-14 pr-khono" role="status">
          <Icon ve="info" s={15} />
          <span>
            {A.uiTx(L.khong, { can: thieu, kythi: ky }) + ' '}
            <a href={A.url.courses()}>{A.uiTx('prKhoNoB', { can: thieu })}</a>
          </span>
        </p>
      ) : null}
    </>
  );
}
/* Mở trang theo kỳ thi ghi trên địa chỉ (…/kho-de-aptis); không ghi thì theo kỳ thi đang theo. Kỳ thi không có thật: null */
export function moKho(loai: 'p' | 'm', ma?: string) {
  const L = TAB[loai],
    can = ma && ma.toUpperCase();
  if (can && !(can in A.EXAMS)) return null;
  const KY = A.testExams(L.de()),
    muon = can || A.pickExam(),
    ky = KY.includes(muon) ? muon : KY[0] || 'VSTEP',
    tat = !!can && !A.examList().includes(can); /* admin đang ẩn kỳ thi này: không nhắc tên nó */
  if (can === ky) A.pickExam(ky); /* trang kia và trợ lý bé theo kỳ thi vừa chọn */
  return { ky, thieu: can && can !== ky && !tat ? can : undefined, path: () => (A.testExams(L.de()).length > 1 ? L.ve(ky) : L.goc) };
}
/* Nút vào Sổ câu sai của Luyện tập (p), Thi thử (m), lọc sẵn theo kỳ thi đang xem */
export function NutSoSai({ loai, ky, tour }: { loai: 'p' | 'm'; ky: string; tour?: string }) {
  if (!A.wbook || (A.auth && A.auth.guest)) return null;
  A.wbook.exam(loai, ky);
  const n = A.wbook.count(loai, '', ky);
  return (
    <a className="btn btn-sm b-o ws-link" data-tour-at={tour} href={loai === 'p' ? A.url.practiceWrong() : A.url.mockWrong()}>
      <Icon ve="redo" s={15} />
      {' ' + A.uiTx(loai === 'p' ? 'wbBtnP' : 'wbBtnM')}
      {n ? (
        <>
          {' '}
          <i>{n}</i>
        </>
      ) : null}
    </a>
  );
}
/* Điểm cao nhất của một đề, chưa làm thì -1 */
export const diemCao = (id: string, thi?: boolean) =>
  A.store
    .get()
    .tests.filter((x) => x.id === id && x.score10 != null && (!thi || x.skill === 'mock'))
    .reduce((m, x) => Math.max(m, x.score10!), -1);
