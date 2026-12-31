import { A, chu } from '../nen/app';
import { Icon, kieu } from '../nen/chung';
import { Html } from '../nen/html';
import { laDienThoai, loaiPhan, type MayBaiHoc } from './may';
import type { KhongCham, PhanHoc } from './kieu';

/* Mảnh chung của màn học và thanh trên cùng, dãy số câu */
const net = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;
export const MuiXuong = ({ s = 18 }: { s?: number }) => (
  <svg {...net} width={s} height={s}>
    <path d="M6 9l6 6 6-6" />
  </svg>
);
export const MuiTrai = () => (
  <svg {...net}>
    <path d="M15 18l-6-6 6-6" />
  </svg>
);
export const DauX = () => (
  <svg {...net} width={20} height={20}>
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
);
export const LoaiPhan = ({ p }: { p: PhanHoc }) => {
  const t = A.partType(p);
  return t ? <em className={'ptype not-italic inline-flex items-center px-2 py-0.25 rounded-full text-12 font-bold tracking-[.02em] normal-case [vertical-align:1px] ml-1 text-[color:var(--pc)] bg-[color:var(--pb)] pt-' + loaiPhan(p)}>{t}</em> : null;
};
/* Nhãn riêng của phần: Học trước (truoc: 1, khóa Cấp tốc, sửa ở Soạn bài › Mẹo & việc khác) hoặc Luyện thêm (them: 1) */
export const NhanPhan = ({ p }: { p: PhanHoc }) => {
  const k = p.them ? 'them' : p.truoc ? 'truoc' : '';
  return k ? <em className={'ptype not-italic inline-flex items-center px-2 py-0.25 rounded-full text-12 font-bold tracking-[.02em] normal-case [vertical-align:1px] ml-1 text-[color:var(--pc)] bg-[color:var(--pb)] pt-' + k}>{A.uiTx(k === 'them' ? 'lsThem' : 'lsTruoc')}</em> : null;
};
/* Phần gồm mấy màn: cùng số với dãy ô và số n ở đầu thẻ câu hỏi */
export const soCauPhan = (p: PhanHoc) => p.pages.reduce((t, q) => t + A.soMan(q, p), 0) + (p.pages.every((q) => q.kind === 'tvideo') ? ' video' : ' câu');
/* Phần có câu không chấm điểm (thẻ từ, nói, viết, bài giảng): "đúng a/b câu chấm điểm", kèm dòng nói mấy câu còn lại là gì (docs/10 mục 60) */
export const cauCham = (kc: { n: number }) => ' câu' + (kc.n ? ' ' + A.uiTx('kcDuoi') : '');
export const DongKhongCham = ({ kc }: { kc: KhongCham }) =>
  kc.n ? <p className="muted end-kc">{A.uiTx('kcDong', { n: kc.n, ds: kc.ds.map(([t, n]) => n + ' ' + t).join(', ') })}</p> : null;
/* Mục cuối buổi: tên theo thứ buổi đó có (A.hw.name), không thì Tự đánh giá */
export const tenCuoi = (M: MayBaiHoc) => (A.hw && A.hw.name(M.S)) || chu('lsSelf', 'Tự đánh giá');
export const sangCuoi = (M: MayBaiHoc) => {
  const n = tenCuoi(M);
  return n.charAt(0).toLowerCase() + n.slice(1);
};

/* Sổ tay, câu sai của bài: util nghe data-notes */
function NutSo({ M }: { M: MayBaiHoc }) {
  const { S } = M,
    h = A.notesHas(S),
    sai = A.mistakes ? A.mistakes.count(S) : 0,
    dt = laDienThoai(),
    ten = h.vocab && h.grammar ? 'Sổ tay' : h.vocab ? 'Sổ từ vựng' : 'Sổ ngữ pháp';
  return (
    <div className="row" style={{ gap: 12 }} data-tour-at="lesson-notes">
      {/* điện thoại: có câu sai thì gộp vào một nút, sổ mở ra có đủ các thẻ */}
      {(h.vocab || h.grammar) && !(dt && sai) ? (
        <button
          className="btn btn-sm b-o l-notes gap-1.5 max-640:px-2.5 max-640:py-0"
          data-notes={`${S.id}:${h.vocab ? 'vocab' : 'grammar'}`}
          aria-haspopup="dialog"
          aria-label={'Mở ' + ten.charAt(0).toLowerCase() + ten.slice(1)}
        >
          <Icon ve={h.vocab ? 'cards' : 'book'} s={16} />
          <span>{ten}</span>
        </button>
      ) : null}
      {sai ? (
        <button
          className="btn btn-sm b-o l-notes gap-1.5 max-640:px-2.5 max-640:py-0 l-wrong max-640:[&_i]:inline-grid"
          data-notes={S.id + ':wrong'}
          aria-haspopup="dialog"
          aria-label={`Mở sổ tay của bài học, còn ${sai} câu sai`}
        >
          {dt ? (
            <b className="text-14 text-red whitespace-nowrap">{sai + ' sai'}</b>
          ) : (
            <>
              <Icon ve="redo" s={16} />
              <span>Câu sai</span>
              <i>{sai}</i>
            </>
          )}
        </button>
      ) : null}
    </div>
  );
}
export function ThanhTren({ M }: { M: MayBaiHoc }) {
  const { S, L, NP, CID } = M,
    st = A.sessionStats(S) /* cùng một số với thẻ buổi ở trang Khóa học, Trang chủ */,
    loai = M.cuoiBai ? '' : [A.partType(M.phan), M.phan.them ? A.uiTx('lsThem') : M.phan.truoc ? A.uiTx('lsTruoc') : ''].filter(Boolean).join(' · ');
  return (
    <header className="l-top">
      <div className="l">
        <a className="ib" href={'#/khoa-hoc/' + CID} aria-label={'Quay lại khóa ' + (A.courseName(M.khoa) || 'khóa học')}>
          <Icon ve="back" />
        </a>
        <h1>{`Bài ${S.no} - ${S.title}`}</h1>
        <button type="button" className="l-ttl hidden max-640:flex max-640:items-center max-640:justify-between max-640:gap-1.5 max-640:flex-1 max-640:min-w-0 max-640:min-h-11 max-640:px-1 max-640:py-0 max-640:[border:0] max-640:[background:none] max-640:text-ink max-640:text-left max-640:[font:inherit] max-640:cursor-pointer max-640:[&_span]:min-w-0 max-640:[&_span]:grid max-640:[&_span]:leading-[1.25] max-640:[&_small]:text-12 max-640:[&_small]:text-mute max-640:[&_svg]:flex-none max-640:[&_svg]:[transition:transform_.2s] max-640:[&[aria-expanded=true]_svg]:[transform:rotate(180deg)]" data-act="navtoggle" data-tour-at="lesson-nav" aria-expanded={M.moMucLuc} onClick={M.batMucLuc}>
          <span>
            <small>{M.cuoiBai ? 'Bài ' + S.no : `Phần ${L.part + 1}${loai ? ' · ' + loai : ''}`}</small>
            <b>{M.cuoiBai ? tenCuoi(M) : M.phan.title || M.phan.name}</b>
          </span>
          <MuiXuong />
        </button>
      </div>
      <div className="row" style={{ gap: 12 }}>
        <Html h={A.coChuBtn('bai')} />
        {A.tourBtn ? <Html h={A.tourBtn()} /> : null}
        <NutSo M={M} />
        <div className="vong-pt" style={kieu({ '--p': st.prog })}>
          <span>{st.prog + '%'}</span>
        </div>
        <span style={{ fontSize: 15, fontWeight: 500, color: 'var(--mute)' }}>
          {chu('lsPhanN', 'Xong {a}/{b} phần').replace('{a}', String(st.pXong)).replace('{b}', String(NP))}
        </span>
      </div>
    </header>
  );
}

const TEN = { ok: 'đã làm đúng', some: 'đúng một phần', no: 'sai', '': 'chưa làm' };
/* Dãy số câu của phần. Nhiều câu: A.sqFit (util.js, docs/10 mục 26) tự ẩn bớt số cho vừa MỘT dòng, trượt theo câu đang làm; vì vậy hidden ở đây là giá trị ban đầu, React không đụng lại */
export function DaySo({ M }: { M: MayBaiHoc }) {
  const { L, S } = M,
    p = M.phan,
    ps = M.PS(),
    C = M.cacMan(),
    nay = ps.qi < p.pages.length ? M.si() : 0,
    K = C.map(([gi, i]) => M.ttCau(L.part, gi, i)),
    kc = A.khongCham(p, ps, true),
    dem = (x: string) => String(K.filter((k) => k === x).length),
    nhieu = C.length > 1,
    lat = (d: 1 | -1, ten: string) => (
      <button type="button" className="sq sq-more" data-sqmv={d} aria-label={ten} hidden onClick={() => A.sqFit(M.goc, d)}>
        …
      </button>
    );
  return (
    <section
      className={'card prog-card' + (nhieu ? '' : ' p1') + (M.moSo ? ' on' : '')}
      data-tour-at={laDienThoai() && nhieu && !M.moSo ? undefined : 'lesson-prog'}
      aria-label="Tiến trình phần đang học"
    >
      <div className="prog-h flex flex-col leading-[1.3] text-13 gap-0.75 flex-[0_1_auto] max-w-[420px]">
        <span className="prog-k flex items-center gap-2.5 flex-wrap">
          <span className="tag up">{`Bài ${S.no} · Phần ${L.part + 1}`}</span>
          <LoaiPhan p={p} />
          <NhanPhan p={p} />
          <span className="muted">{soCauPhan(p) + (kc.n ? ' · ' + A.uiTx('kcDau', { n: kc.k! }) : '')}</span>
        </span>
        <b>{p.title}</b>
      </div>
      <div className="sq-wrap" key={L.part}>
        {nhieu ? <span className="hidden min-1024:block min-1024:text-[13.5px] min-1024:leading-[1.3] min-1024:text-mute">{chu('lsSqT', 'Câu')}</span> : null}
        <div className="squares grid grid-cols-[repeat(auto-fill,minmax(44px,1fr))] gap-2" data-sqfit={`${S.id}:${L.part}`}>
          {lat(-1, chu('sqPrevAria', 'Hiện các câu trước'))}
          {C.map(([gi, i], k) => {
            const la = gi === ps.qi && i === nay,
              cung = gi === ps.qi && M.gom() && M.dsCau(gi).includes(i) /* cùng màn với câu đang mở */,
              tu = A.selfMark(p.pages[gi]) || !!(ps.sf || {})[gi];
            return (
              <button
                key={k}
                className={'sq ' + (la && !(cung && M.G.checked) ? 'cur' : K[k] + (cung ? ' cung' : ''))}
                data-sqi={k}
                data-jump={`${L.part}:${gi}:${i}`}
                aria-label={`Câu ${k + 1}, ${K[k] === 'ok' && tu ? 'đã làm' : TEN[K[k]]}`}
                aria-current={la ? 'step' : 'false'}
                onClick={() => M.chonCau(gi, i)}
              >
                {k + 1}
              </button>
            );
          })}
          {lat(1, chu('sqNextAria', 'Hiện các câu sau'))}
        </div>
        {C.length > 6 ? (
          <>
            <div className="sq-strip flex gap-0.5 w-full max-w-90 [&[hidden]]:hidden" aria-hidden="true" hidden>
              {K.map((k, i) => (
                <i key={i} className={k} />
              ))}
            </div>
            <span className="vh" aria-live="polite">
              <span className="sq-sum" />
              {'. ' + chu('sqTally', 'Đúng {ok}, sai {no}, chưa làm {todo}').replace('{ok}', dem('ok')).replace('{no}', dem('no')).replace('{todo}', dem(''))}
            </span>
          </>
        ) : null}
      </div>
    </section>
  );
}
