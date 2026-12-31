import { Fragment, type ReactNode } from 'react';
import { A, chu } from '../nen/app';
import { CongTacDoc, Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { KhungCau, useNhip } from '../nen/may';
import { chiDoc, coQT, laDienThoai, loaiPhan, type MayBaiHoc } from './may';
import { PhanHoi } from './PhanHoi';
import { ThanCau } from './ThanCau';
import { DauX, MuiTrai, MuiXuong } from './ThanhTren';
import type { Cau } from './kieu';

/* Thẻ câu hỏi: thanh tiến độ, mẹo, đề bài, thân câu, hàng nút */
/* Dạng câu → tên, màu nhãn. Dạng thêm (qt-them.js) khai tên, màu cùng chỗ với dạng đó */
const DANG: Record<string, [string, string]> = {
  mc: ['Trắc nghiệm', 't-pur'],
  order: ['Sắp xếp câu', 't-blu'],
  match: ['Nối cặp', 't-amb'],
  type: ['Gõ đáp án', 't-grn'],
  cards: ['Flashcard', 't-red'],
  theory: ['Lý thuyết', 't-red'],
  dialogue: ['Lời thoại', 't-blu'],
  speak: ['Luyện nói', 't-red'],
  write: ['Luyện viết', 't-amb'],
  ms: ['Chọn nhiều đáp án', 't-pur'],
  tf: ['Đúng / Sai', 't-blu'],
  fill: ['Điền vào chỗ trống', 't-grn'],
  open: ['Tự luận ngắn', 't-grn'],
  passage: ['Bài đọc / nghe', 't-blu'],
  dd: ['Chọn từ thả xuống', 't-amb'],
  hot: ['Chạm chọn từ', 't-red'],
  cat: ['Phân loại', 't-amb'],
  ar: ['Đọc to', 't-red'],
  tvideo: ['Video tương tác', 't-red'],
};
Object.values(A.qt.EXT).forEach((t) => {
  if (t && t.k) DANG[t.k] = [t.name!, t.tone || 't-blu'];
});
/* Giờ gợi ý đã nằm trên nút Bấm giờ, không làm tiêu đề */
const boGio = (s?: unknown) =>
  String(s || '')
    .replace(/\s*thời gian gợi ý:?\s*\d+ phút\.?\s*/i, ' ')
    .trim();
const khong = { style: { display: 'contents' } };

/* Lời dặn có số phút ("Làm trong 8 phút", "Thời gian gợi ý: 10 phút"): có nút bấm giờ tại chỗ */
function BamGio({ M, loi }: { M: MayBaiHoc; loi: string }) {
  useNhip(M);
  const m = /(?:làm trong|thời gian gợi ý:?|như thi thật:)\s*(\d+) phút/i.exec(loi),
    chay = M.dangBamGio();
  if (!m) return null;
  if (!chay && A.nhieuCau(M.hd()) && M.si() !== M.dsCau(M.PS().qi)[0]) return null; /* giờ của cả bài: chỉ mời bấm ở câu đầu, kẻo tưởng là giờ của một câu */
  const con = chay ? M.gioCon() : 0;
  return (
    <div className="ls-gio flex items-center gap-2 mt-2.5 max-640:mt-1.5" style={M.G.checked ? { visibility: 'hidden' } : undefined}>
      {chay ? (
        <>
          <span className="tag t-gray" role="timer" data-gio="">
            <Icon ve="clock" s={16} />{' '}
            <b>
              {con
                ? chu('lsClockLeft', 'Còn {x}').replace('{x}', Math.floor(con / 60) + ':' + String(con % 60).padStart(2, '0'))
                : chu('lsClockEnd', 'Hết giờ')}
            </b>
          </span>
          <button type="button" className="btn btn-sm b-o" data-act="gio0" aria-label={chu('lsClockStop', 'Dừng bấm giờ')} onClick={M.thoiGio}>
            <Icon ve="x" s={16} />
          </button>
        </>
      ) : (
        <button type="button" className="btn btn-sm b-o" data-act="gio" data-n={m[1]} onClick={() => M.bamGio(+m[1])}>
          <Icon ve="clock" s={16} />
          {' ' + chu('lsClock', 'Bấm giờ {n} phút').replace('{n}', m[1])}
        </button>
      )}
    </div>
  );
}
/* Mẹo làm bài đứng TRƯỚC câu hỏi (cách của OLMS), thu còn một dòng để thấy câu hỏi ngay; học viên bấm mở thì nhớ, lần sau mở sẵn (máy tính).
   Mẹo chỉ mở sau khi chấm (vì lộ đáp án) nằm dưới câu trả lời, không đẩy câu hỏi xuống */
function Meo({ ds }: { ds: string[] }) {
  let k = '';
  try {
    k = localStorage.getItem('itts-tip') || '';
  } catch {
    /* bỏ qua */
  }
  return (
    <details className="ls-tip mx-6 mt-2.5 mb-0 rounded-12 bg-ambT [&:has(+.fb-bar)]:mb-3 max-759:mx-3.5 max-640:[&>summary]:min-h-11 max-640:[&>summary]:px-3 max-640:[&>summary]:py-1 max-640:[&>summary]:gap-2" open={k === '1' && A.rongMan() > 759}>
      <summary
        onClick={(e) => {
          try {
            localStorage.setItem('itts-tip', (e.currentTarget.parentNode as HTMLDetailsElement).open ? '0' : '1');
          } catch {
            /* bỏ qua */
          }
        }}
      >
        <span className="inline-flex items-center gap-1.5 flex-none font-bold text-15 text-amb max-640:text-14">
          <Icon ve="bulb" s={18} />
          {' ' + chu('lsTip', 'Mẹo làm bài')}
        </span>
        <span className="ls-tip-1 flex-1 min-w-0 whitespace-nowrap overflow-hidden text-ellipsis text-15 max-640:text-14">{ds[0]}</span>
        <span className="ls-tip-c flex-none text-amb grid">
          <Icon ve={A.icon.down ? 'down' : 'next'} s={16} />
        </span>
      </summary>
      <ul>
        {ds.map((x, i) => (
          <li key={i}>{x}</li>
        ))}
      </ul>
    </details>
  );
}
/* Lời bé đứng dưới đề. Lần đầu gặp một dạng câu, một loại phần thì là lời chỉ cách làm */
function loiBe(M: MayBaiHoc, q: Cau, nM: number, coMeo: boolean): string {
  const { L, S } = M,
    p = M.phan,
    ps = M.PS(),
    dt = laDienThoai(),
    khoa = L.part + ':' + ps.qi + '.' + (q._gom ? 'g' : M.si());
  if (M.G.checked) return (M.loiBe.k === khoa && M.loiBe.h) || ''; /* chấm xong giữ nguyên lời bé */
  let h = '';
  if (!(coMeo || ps.again || ps.redo || L.redoN)) {
    const con = q.kind === 'passage' ? (q.qs || [])[0] : null,
      hk = con ? con.kind : q.kind,
      thu = A.lessonIsTest(p),
      ma = 'part:' + loaiPhan(p),
      ds: string[] = [];
    /* phần gộp nhiều kỹ năng: nói theo dạng bài đang mở */
    if (
      nM === 1 &&
      (thu ||
        (!/[,&]/.test(p.name || '') &&
          A.meoHopKyNang(
            (A.HINTS || []).find((x) => x && x.id === ma),
            q,
          )))
    )
      ds.push(ma);
    if (hk && !thu && !(dt && q.kind === 'passage' && A.qt.haiThe(q))) ds.push('kind:' + hk);
    h =
      (A.hintSay && A.hintSay(ds, S.id + ':' + L.part + ':' + ps.qi + (M.si() ? '.' + M.si() : ''), p.name)) ||
      (dt || q.kind === 'tvideo' || chiDoc(q) ? '' : A.buddySay('think', nM + L.part));
  }
  M.loiBe = { k: khoa, h };
  return h;
}
export const kemLuuY = (q: Cau) => [q.sample, q.note && chu('lsNote', 'Lưu ý') + ': ' + q.note].filter(Boolean).join('\n\n');

export function CauHoi({ M }: { M: MayBaiHoc }) {
  const { S, L, G, CID } = M,
    p = M.phan,
    ps = M.PS(),
    q = M.cau(),
    F = M.hd(),
    kem = M.kem(),
    C = M.cacMan(),
    T = C.length,
    { dau: nM, chu: soCau } = M.soMan(),
    viTri = `${soCau}/${T}` /* nhóm câu nghe chung: 1–7/10 */,
    pct = Math.round(((T - M.conMan()) / T) * 100),
    dt = laDienThoai(),
    con = q.kind === 'passage' ? (q.qs || [])[0] : null, /* câu đang làm: nhãn, mẹo ghi dạng của chính câu đó */
    lan = !!q._gom && q.qs!.some((x) => x.kind !== con!.kind); /* nhóm nghe chung có nhiều dạng: tên dạng ghi ở từng câu */
  const nhan =
    q.kind === 'mw'
      ? chu('lsWriteTag', 'Bài viết')
      : lan
        ? chu('lsNgheT', 'Bài nghe')
        : con
        ? A.qt.name(con.kind)
        : q.type || (q.kind === 'passage' ? (q.plain ? A.qt.tenGiang(q) : chu('lsRich', 'Bài đọc')) : (DANG[q.kind] || [q.kind])[0]);
  const loi =
    (['cards', 'theory', 'dialogue', 'speak', 'write'].includes(q.kind)
      ? q.instr
      : (q.plain ? q.title : '') ||
        boGio(q.p) ||
        q.instr ||
        (q._len && q.kind === 'passage' ? q.qs![0].p : '') ||
        (q.kind === 'passage' && (q.text || []).length ? chu('lsReadAsk', 'Bạn đọc bài rồi trả lời các câu hỏi.') : '') ||
        q.title ||
        (q._gom ? chu('lsNgheAsk', 'Nghe rồi trả lời các câu bên dưới.') : q.kind === 'passage' ? chu('lsSetAsk', 'Làm câu sau.') : '')) || '';
  const [de, ghi] = A.deBai(A.qt.boHinhT(loi)) /* câu lệnh / khung từ, ví dụ, gợi ý */,
    phu = (t: string): ReactNode => {
      const [x, y] = A.deBai(t);
      return (
        <>
          <p className="q-sub">{x}</p>
          <Html h={y} />
        </>
      );
    },
    phuDe =
      q.kind === 'passage' && q.plain && boGio(q.p) && boGio(q.p) !== loi ? (
        phu(boGio(q.p))
      ) : q.kind === 'tvideo' && A.tv ? (
        <p className="q-sub">{A.tv.desc(q)}</p>
      ) : (['mc', 'type', 'order', 'match'].includes(q.kind) || coQT(q.kind)) && q.instr && q.instr !== loi ? (
        phu(q.instr)
      ) : null,
    hienS = q.s && !A.qt.ownsS(q.kind);
  const hk = con ? con.kind : q.kind,
    nhanDang = (
      <>
        <span className={'tag up ' + (lan ? 't-blu' : (DANG[hk] || ['', 't-gray'])[1])}>{nhan}</span>
        {A.hintBtn && hk && !lan ? <Html h={A.hintBtn('kind:' + hk)} /> : null}
        {(q._gom ? q.qs!.some((x) => A.docChon.coThe(p, { ...q, qs: [x] })) : A.docChon.coThe(p, q)) ? <CongTacDoc xong={M.veBai} /> : null}
      </>
    );
  let lai: ReactNode = null;
  const dai = (a: number) => (q._gom && q.qs!.length > 1 ? `${a}–${a + q.qs!.length - 1}` : String(a));
  if (L.redoN) lai = <span className="tag t-amb q-redo max-640:self-start">{'Làm lại câu sai' + (L.redoT! > 1 ? ` ${dai(L.redoI || 1)}/${L.redoT}` : '')}</span>;
  else if (ps.redo && ps.redo.includes(ps.qi)) {
    const D = ps.redo.flatMap((gi) => M.dsCau(gi).map((i) => gi + '.' + i));
    lai = <span className="tag t-amb q-redo max-640:self-start">{'Làm lại câu sai' + (D.length > 1 ? ` ${dai(D.indexOf(ps.qi + '.' + M.dsCau(ps.qi)[q._gom ? 0 : M.dsCau(ps.qi).indexOf(M.si())]) + 1)}/${D.length}` : '')}</span>;
  }
  const chinh = CID === A.MAIN_COURSE,
    nutPhu = (
      <div className="qb-acts flex items-center gap-0.5 ml-auto flex-none">
        <Html
          h={
            A.askBtn('data-act="askmentor"') +
            A.reportBtn({
              where: `Bài ${S.no} · Phần ${L.part + 1} (${p.name}) · ${M.choCau()}`,
              key: chinh ? 'VSTEP_SESSIONS' : 'COURSE_SESSIONS',
              path: [...(chinh ? [] : [CID]), M.SS.indexOf(S), 'parts', L.part, 'pages', ps.qi],
              q: A.nhieuCau(F) ? M.si() + 1 : '' /* câu thứ mấy của bài: trình soạn tô đúng câu đó */,
            })
          }
        />
      </div>
    );
  const meoTruoc = A.lessonTips(p, F, false),
    meo = G.checked && M.xongHD() ? A.lessonTips(p, F, true) : meoTruoc,
    be = loiBe(M, q, nM, meo.length > 0),
    ra = A.loiRaBai(CID),
    thoat = A.auth?.guest ? ra.ten : chu('lsExit', 'Thoát về trang khóa học, kết quả vẫn được giữ'),
    khoa = M.khoaCau() + ':' + M.lan;
  return (
    <div className="card quiz">
      <div className="qtop">
        <a className="nav q-exit" href={ra.href} aria-label={thoat} title={thoat}>
          <DauX />
          <span aria-hidden="true">{chu('lsExitShort', 'Thoát')}</span>
        </a>
        <div className="bar big" role="progressbar" aria-label="Tiến trình phần" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
          <i style={{ width: pct + '%' }} />
        </div>
        {T > 1 && dt ? (
          <button
            type="button"
            className="q-n"
            data-tour-at={M.moSo ? undefined : 'lesson-prog'}
            data-act="sqs"
            aria-expanded={M.moSo}
            aria-label={chu('lsProgAria', 'Câu {i} trên {n}, bấm để chọn câu khác').replace('{i}', soCau.replace('–', ' đến ')).replace('{n}', String(T))}
            onClick={M.batDaySo}
          >
            {viTri}
            <MuiXuong />
          </button>
        ) : T > 1 ? (
          <span className="stat flex items-center gap-0.75 font-bold text-15 flex-none">{viTri}</span>
        ) : null}
        {ps.streak > 1 ? (
          <span key={ps.streak} className={'stat flex items-center gap-0.75 font-bold text-15 flex-none q-fire' + (G.pop ? ' pop' : '')} style={{ color: 'var(--org)' }}>
            <Icon ve="flame" />
            <span className="vh">Chuỗi đúng</span>
            {ps.streak}
          </span>
        ) : null}
        <button className="nav" data-act="prev" aria-label={chu('lsPrevAria', 'Câu trước')} disabled={nM === 1} onClick={M.truoc}>
          <MuiTrai />
        </button>
        <button className="nav" data-act="next" aria-label={chu('lsNextAria', 'Câu tiếp theo')} onClick={() => M.tiep()}>
          <Icon ve="next" />
        </button>
      </div>
      <Fragment key={khoa}>
        {meoTruoc.length ? <Meo ds={meo} /> : null}
        <div className="qb">
          {/* Điện thoại: nhãn dạng câu, Hỏi Mentor, Phản ánh xuống dưới câu hỏi; trên câu hỏi chỉ còn thanh đầu trang và một hàng số */}
          {dt ? (
            lai
          ) : (
            <div className="row" style={{ alignItems: 'flex-start' }}>
              {nhanDang}
              {lai}
              {nutPhu}
            </div>
          )}
          <div className="q-de flex items-start justify-between gap-3 [&>h3]:flex-1 [&>h3]:min-w-0">
            <h3 tabIndex={-1} style={{ outline: 'none' }} className={q.kind === 'tvideo' ? 'vh' /* tên bài đã nằm trên góc video */ : de.length > 90 ? 'long' : undefined}>{de}</h3>
            <BamGio
              M={M}
              loi={[loi, q.p, q.instr, q.plain && (q.qs || []).length ? (q.text || [])[0] : '', kem?.moi ? (kem.q.text || [])[0] : '', ps.qi === 0 ? (p.tips || []).join(' ') : ''].join(' ')}
            />
          </div>
          <Html h={ghi} />
          {/* Bấm Đã hiểu là tour.js tự gỡ lời này, nên React để nguyên khối, không giữ từng nút bên trong */}
          {be ? <KhungCau {...khong} lan={0} h={be} /> : null}
          {phuDe}
          {q.ctx ? <div className={'sent' + (hienS ? ' ctx' : '')}>{q.ctx}</div> : null}
          {hienS ? <div className="sent">{q.s}</div> : null}
          {q.img ? (
            <div className="pic pic-img">
              <img src={q.img} alt="" loading="lazy" />
            </div>
          ) : null}
          {q.pic && q.kind !== 'lb' && A.art[q.pic] ? (
            <div className="pic">
              <div>
                <Html h={A.art[q.pic]()} />
              </div>
            </div>
          ) : null}
        </div>
        <ThanCau M={M} q={q}>
          {q.kind === 'write' && G.checked && (q.sample || q.note) ? (
            <div className="note ls-mau [&_p]:mx-0 [&_p]:mt-1 [&_p]:mb-0">
              <b>{chu('lsSampleT', 'Bài mẫu')}</b>
              <p className="pl">{kemLuuY(q)}</p>
            </div>
          ) : null}
        </ThanCau>
        {!meoTruoc.length && meo.length ? <Meo ds={meo} /> : null}
        {dt ? (
          <div className="q-more max-640:flex max-640:items-center max-640:gap-1.5 max-640:flex-wrap max-640:px-3.5 max-640:pt-1 max-640:pb-2.5">
            {q.kind === 'tvideo' ? null /* tên bài đã nói là video */ : nhanDang}
            {nutPhu}
          </div>
        ) : null}
        <PhanHoi M={M} q={q} />
      </Fragment>
    </div>
  );
}
/* Đáp án của video. Câu khác đã có lời giải ngay ở thanh nhận xét, bài viết có bài mẫu dưới ô viết, nên không lặp lại */
export function DapAn({ M }: { M: MayBaiHoc }) {
  const qi = M.PS().qi,
    q = M.phan.pages[qi],
    mo = M.dapAn === M.L.part + ':' + qi;
  return (
    <section className="helpers grid gap-4 grid-cols-[minmax(0,1fr)]" aria-label="Đáp án">
      {q && q.kind === 'tvideo' ? (
        <div className="card">
          <div className="row">
            <div className="row" style={{ justifyContent: 'flex-start' }}>
              <span className="ico" style={{ background: 'var(--grnT)', color: 'var(--grnI)', width: 32, height: 32, borderRadius: 10 }}>
                <Icon ve="check" />
              </span>
              <h3>{`Đáp án · Hoạt động ${qi + 1}`}</h3>
            </div>
            {M.G.checked ? (
              <button className="btn btn-sm b-o" data-act="toggleans" aria-expanded={mo} onClick={M.batDapAn}>
                {mo ? 'Ẩn đáp án' : 'Hiện đáp án'}
              </button>
            ) : null}
          </div>
          {mo ? (
            <div className="stack" style={{ gap: 10 }}>
              <div className="ans">
                <b>{`Hoạt động ${qi + 1}: ${A.qt.name(q.kind)}`}</b>
                <p style={{ whiteSpace: 'pre-line' }}>{A.qt.answerText(q) + (q.ex ? '\n' + q.ex : '')}</p>
              </div>
            </div>
          ) : (
            <p className="muted" style={{ fontSize: 14 }}>
              {chu('tvAnsLock', 'Đáp án mở khi bạn xem xong video.')}
            </p>
          )}
        </div>
      ) : null}
    </section>
  );
}
