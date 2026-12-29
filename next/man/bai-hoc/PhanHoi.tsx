import type { ReactNode } from 'react';
import { A, chu } from '../nen/app';
import { Be, CauBe, Icon } from '../nen/chung';
import { useNhip } from '../nen/may';
import { chiDoc, coQT, dangThem, type MayBaiHoc } from './may';
import type { Cau } from './kieu';

/* Hàng nút dưới câu hỏi: chưa chấm thì Bỏ qua, Kiểm tra; chấm rồi thì thanh nhận xét (đúng, đúng một phần, chưa đúng) và Tiếp tục */
const thay = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (m, k) => (v[k] != null ? String(v[k]) : m));

function ChuaCham({ M, q }: { M: MayBaiHoc; q: Cau }) {
  useNhip(M, 'go');
  if (q.kind === 'tvideo')
    return (
      <div className="foot row">
        <button className="btn b-o" data-act="next" onClick={() => M.tiep()}>
          {chu('tvBoQua', 'Bỏ qua phần này')}
        </button>
        <span className="muted tv-foot text-14 text-right">{chu('tvFoot', 'Xem hết video để ghi nhận kết quả')}</span>
      </div>
    );
  const duoc = M.chamDuoc(q),
    kem = M.kem(),
    haiThe = !!kem || (q.kind === 'passage' && A.qt.haiThe(q)); /* điện thoại đang ở thẻ bài đọc, bài giảng: nút chính dẫn sang câu hỏi */
  return (
    <div className={'foot row' + (haiThe ? ' f-the' : '')}>
      <button className="btn b-o" data-act="next" data-mot="" onClick={() => M.tiep()}>
        Bỏ qua
      </button>
      <span className="f-thieu ml-auto text-14 font-semibold text-mute text-right [&:empty]:hidden" role="status">
        {M.conThieu(q)}
      </span>
      {haiThe ? (
        <button className="btn b-g f-sang hidden" data-act="sangcau" onClick={M.sangCau}>
          {kem ? chu('lsSangLam', 'Sang bài làm') : chu('lsSangCau', 'Sang câu hỏi')}
        </button>
      ) : null}
      <button className={'btn f-cham ' + (duoc ? 'b-g' : 'b-x')} data-act="check" data-mot="750" disabled={!duoc} onClick={M.bamKiemTra}>
        {M.tenNutCham(q)}
      </button>
    </div>
  );
}
/* Đơn vị đếm: bài nhiều câu đếm theo câu; một câu có nhiều ô, nhiều cặp thì đếm đúng thứ học viên nhìn thấy, không ghi "0/1 câu" */
const donVi = (q?: Cau): string =>
  !q
    ? 'ý'
    : q._gom
      ? 'câu'
      : q.kind === 'passage'
      ? donVi((q.qs || [])[0])
      : q.kind === 'match'
        ? 'cặp'
        : (q.blanks || []).length || ['dd', 'fill', 'tb', 'lb'].includes(q.kind)
          ? 'ô'
          : 'ý';
const doiY = (s: string, q: Cau) => s.replace(/ ý(?=[ .,]|$)/g, ' ' + donVi(q));
const dapAn = (q: Cau) =>
  String(
    coQT(q.kind)
      ? A.qt.answerText(q)
      : ['mc', 'theory', 'dialogue'].includes(q.kind)
        ? q.opts![q.a!]
        : q.kind === 'match'
          ? q.pairs!.map((x) => x[0] + ' – ' + x[1]).join(' · ')
          : q.a || '',
  ).replace(/\.\s*$/, '');

const LuuY = ({ q }: { q: Cau }) =>
  q.note ? (
    <p>
      <b>{chu('lsNote', 'Lưu ý') + ':'}</b> <span className="pl">{q.note}</span>
    </p>
  ) : null; /* lời dặn kèm bài mẫu: chỉ hiện cùng lúc với bài mẫu */

export function PhanHoi({ M, q: q0 }: { M: MayBaiHoc; q: Cau }) {
  const { G, L } = M,
    ps = M.PS();
  if (!G.checked) return <ChuaCham M={M} q={q0} />;
  /* Câu trong bài đọc, bài nghe: thanh kết quả nói về chính câu đó, cùng kiểu với câu lẻ */
  const qt = coQT(q0.kind),
    con = q0.kind === 'passage' && !chiDoc(q0) && !q0._gom,
    giai = con ? A.qt.exCau(q0) : q0._gom ? '' : A.qt.exText(q0) /* lời giải không nhắc lại đáp án đã ghi */,
    q: Cau = con ? { ...q0.qs![0], ex: giai } : q0,
    x = qt ? (con ? M.X().sub![0] : M.X()) : null,
    qtc = coQT(q.kind),
    mem = ['cards', 'speak', 'write'].includes(q.kind) || (qtc && A.qt.soft(q, x)) || chiDoc(q),
    pp = qtc ? A.qt.partial(q, x) : null,
    ppGoc = qt ? A.qt.partial(q0, M.X()) : null,
    ptr = G.pt || null,
    doc = M.doc();
  const gon =
    ptr && (!ppGoc || ppGoc.total < 2) /* một dòng, khi điện thoại đang cuộn xem lại câu */
      ? thay(doiY(chu('ptTitle', 'Đúng {dung}/{tong} ý'), q0), { dung: ptr[0], tong: ptr[1] })
      : ppGoc && ppGoc.total > 1
        ? thay(chu('lsFbQ', 'Đúng {dung}/{tong}'), { dung: ppGoc.right, tong: ppGoc.total })
        : A.selfMark(q0)
          ? chu('lsFbDone', 'Đã làm xong')
          : G.res === true
            ? chu('lsFbOk', 'Đúng rồi')
            : chu('lsFbNo', 'Chưa đúng');
  const thanh = (mau: string, mood: string, ten: ReactNode, than: ReactNode) => (
    <div className={'fb-bar ' + mau}>
      <button type="button" className="fb-1 hidden" data-act="fbopen" aria-label={`${gon}. ${chu('lsFbMore', 'Mở lại nhận xét')}`} onClick={M.moNhanXet}>
        {gon}
      </button>
      <div className="m" role="status">
        <Be mood={mood} />
        <div>
          <strong>
            {ten}
            {doc && doc.sau && !mem ? (
              <button type="button" className="nt-ib fb-loa" data-act="nghedap" aria-label={chu('docChonLai', 'Nghe đáp án')} title={chu('docChonLai', 'Nghe đáp án')} onClick={() => A.docChon.nghe(doc)}>
                <Icon ve="volume" s={16} />
              </button>
            ) : null}
          </strong>
          {than}
        </div>
      </div>
      {G.cu || G.rv || (!mem && G.res !== true) || (pp && pp.right < pp.total) ? lamLai : null}
      <button className={'btn ' + (mau === 'ok' ? 'b-g' : 'b-r')} data-act="next" data-mot="" onClick={() => M.tiep()}>
        Tiếp tục
      </button>
    </div>
  );
  const lamLai = (
    <button className="btn b-o" data-act="lamlai" onClick={M.lamLaiCau}>
      <Icon ve="redo" s={16} />
      {' ' + chu('lsLamLai', 'Làm lại')}
    </button>
  );
  if (G.rv)
    return thanh(
      'ok',
      'ok',
      chu('tvRv', 'Ôn xong video!'),
      <p>{(pp && pp.total ? `Lần này đúng ${pp.right}/${pp.total} câu. ` : '') + chu('tvRvX', 'Kết quả ghi nhận vẫn là lần làm đầu.')}</p>,
    );
  /* Đang làm lại câu sai: thêm một dòng, còn bao nhiêu câu sai trong bài */
  const conSai = !mem && (L.redoN || (ps.redo && ps.redo.length)) && A.mistakes ? A.mistakes.count(M.S) : null,
    dongSai = conSai == null ? null : <p>{conSai ? A.uiTx('rdoLeft', { n: conSai }) : A.uiTx('rdoAll')}</p>,
    treu = (
      <p className="bd-tease italic text-14 opacity-85 mt-1">
        <CauBe kieu="tease" hat={ps.qi + 1} />
      </p>
    ),
    chuaDung = <CauBe kieu="no" hat={ps.qi} />,
    capDung = (
      <>
        {'Đáp án đúng: '}
        <b>{dapAn(q)}</b>
        {'.'}
      </>
    );
  if (G.res === true) {
    const combo = ps.streak >= 3 && !mem,
      chiViet = G.wrote && !M.daNoi(q0),
      ten = chiViet ? (
        A.uiTx('snWrote')
      ) : mem ? (
        xongMem(q)
      ) : pp && pp.right < pp.total ? (
        thay(chu('lsSo', 'Bạn đúng {dung}/{tong} câu'), { dung: pp.right, tong: pp.total })
      ) : (
        <CauBe kieu="ok" hat={ps.qi} />
      );
    return thanh(
      'ok',
      combo ? 'combo' : 'ok',
      ten,
      <>
        {combo ? (
          <p style={{ color: 'var(--orgI)', fontWeight: 700 }}>
            <CauBe kieu="combo" hat={ps.streak} n={ps.streak} />
          </p>
        ) : null}
        {loiDung()}
        {dongSai}
      </>,
    );
  }
  function loiDung(): ReactNode {
    if (chiDoc(q)) return null;
    if (pp)
      return (
        <p>
          {[
            !pp.total ? 'Bạn đã xem hết video.' : pp.right === pp.total && pp.total > 1 ? `Đúng cả ${pp.total}/${pp.total} câu.` : '',
            pp.skip ? thay(chu('tvSkipN', 'Còn {n} câu chưa làm.'), { n: pp.skip }) : '',
            q.ex || '',
          ]
            .filter(Boolean)
            .join(' ')}
        </p>
      );
    if (q.kind === 'ar' && mem) return <p>Bạn nghe lại giọng đọc mẫu để so cách phát âm nhé.{q.ex ? ' ' + q.ex : ''}</p>;
    if (q.kind === 'speak' || q.kind === 'pic')
      return (
        <>
          {G.wrote && !M.daNoi(q0) ? <p>{A.uiTx('snWroteX')}</p> : null}
          {q.sample ? (
            <p>
              <b>Bài mẫu:</b> <span className="pl">{q.sample}</span>
            </p>
          ) : (
            <p>{chu('lsNoSample', 'Bạn nghe lại phần ghi âm rồi so với tiêu chí tự chấm nhé.')}</p>
          )}
          {q.sampleAudio ? (
            <p>
              <button type="button" className="btn btn-sm b-o" data-nghemau="" onClick={() => M.phat(q.sampleAudio!)}>
                <Icon ve={G.playing ? 'stop' : 'play'} s={16} /> {G.playing ? chu('lsMauDung', 'Dừng') : chu('lsMauNghe', 'Nghe bài mẫu')}
              </button>
            </p>
          ) : null}
          <LuuY q={q} />
        </>
      );
    if (q.kind === 'mw') return <p>{chu('qxMwDone', 'Bài mẫu hiện dưới từng ô để bạn so.')}</p>;
    if (q.kind === 'rd') return <p>{q.ex || chu('qxRdDone', 'Bạn nghe giọng mẫu rồi nghe lại bài của mình để so sánh nhé.')}</p>;
    if (q.kind === 'write')
      return <p>{`Bạn viết ${A.words(G.text)} từ. ${q.sample ? 'Bạn so với bài mẫu ở ngay trên nhé.' : 'Bạn so lại bài với các tiêu chí tự chấm nhé.'}`}</p>;
    if (q.kind === 'cards') return <p>Giờ làm bài tập để nhớ lâu hơn nhé.</p>;
    return giai ? <p>{giai}</p> : null;
  }
  const canh = q0._gom ? chu('lsGomX', 'Lời giải nằm ngay dưới từng câu.') : dangThem(q).k ? chu('qxFix', 'Đáp án đúng nằm ngay cạnh chỗ sai.') : chu('ptEach', 'Lời giải nằm ở trên.');
  if (ptr) {
    /* Đúng một phần: nền vàng nhạt, không gọi là sai */
    const v = { dung: ptr[0], tong: ptr[1], con: Math.max(0, ptr[1] - ptr[0]) },
      W = (k: string, d: string) => thay(doiY(chu(k, d), q), v);
    return thanh(
      'some',
      'think',
      W('ptTitle', 'Đúng {dung}/{tong} ý'),
      <>
        <p>
          {W('ptKeep', 'Bạn xem lại {con} ý còn lại nhé.') + ' '}
          {pp ? canh : q.kind === 'match' ? null : capDung}
          {giai ? ' ' + giai : null}
        </p>
        {dongSai}
      </>,
    );
  }
  if (pp)
    return thanh(
      'no',
      'sad',
      chuaDung,
      <>
        <p>
          {'Bạn đúng '}
          <b>{`${pp.right}/${pp.total}`}</b>
          {` ${donVi(q)}. ${canh}${q.ex ? ' ' + q.ex : ''}`}
        </p>
        {dongSai}
        {treu}
      </>,
    );
  if (q.kind === 'match') return thanh('no', 'sad', chuaDung, <p>{chu('lsMatchNo', 'Chưa cặp nào đúng. Cặp đúng ghi ngay dưới từng câu.') + ' ' + giai}</p>);
  return thanh(
    'no',
    'sad',
    chuaDung,
    <>
      <p>
        {['fill', 'dd'].includes(q.kind) ? null : capDung}
        {' ' + giai}
      </p>
      {dongSai}
      {treu}
    </>,
  );
}
/* Câu không chấm đúng sai: nói đã xong việc gì */
function xongMem(q: Cau): ReactNode {
  switch (q.kind) {
    case 'cards':
      return 'Xem hết thẻ rồi!';
    case 'speak':
      return chu('lsSpeakDone', 'Xong! Bạn so với bài mẫu rồi tự chấm nhé.');
    case 'write':
      return 'Đã nộp bài!';
    case 'ar':
      return 'Đọc xong rồi, giỏi lắm!';
    case 'passage':
      return A.qt.laDe(q)
        ? chu('lsReadDe', 'Đọc xong đề rồi, giờ làm nhé!')
        : A.qt.tenGiang(q) === 'Bài đọc'
          ? 'Đọc xong rồi!'
          : chu('lsReadDone', 'Đọc xong bài giảng rồi!');
    default:
      return dangThem(q).doneMsg;
  }
}
