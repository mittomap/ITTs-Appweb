import { useState } from 'react';
import { A, chu } from '../nen/app';
import { Icon } from '../nen/chung';
import { KhungCau, useNhip } from '../nen/may';
import type { MayBaiHoc } from './may';
import { cauCham, tenCuoi } from './ThanhTren';

/* Cuối bài học: tài liệu và bài thầy giao, câu còn sai, tự đánh giá, hỏi Mentor, sang bài kế */
function BaiThayGiao({ M }: { M: MayBaiHoc }) {
  const [h] = useState(() => (A.hw ? A.hw.card(M.S) : '')); /* homework.js tự vẽ lại khung này khi nộp, khi có điểm: React chỉ dựng một lần */
  return h ? <KhungCau style={{ display: 'contents' }} lan={0} h={h} /> : null;
}
/* Đã hoàn thành mà còn bài chưa nộp; kết quả chấm về thì dòng này tự đổi */
function ConBaiNop({ M }: { M: MayBaiHoc }) {
  useNhip(M, 'go');
  const H = A.hw ? A.hw.nav(M.S) : null;
  return (
    <div data-hwleft="">
      {H && H.left ? (
        <p className="l-left mx-0 mt-0.5 mb-0 text-15 text-ink2">
          {A.hw!.tx('left', { x: H.t }) + ' '}
          <button type="button" className="link-btn" data-act="hwgo" onClick={M.toiBaiNop}>
            {A.hw!.tx('leftGo')}
          </button>
        </p>
      ) : null}
    </div>
  );
}
export function CuoiBai({ M }: { M: MayBaiHoc }) {
  const { S, L, NP, SS, CID } = M,
    st = A.sessionStats(S),
    ke = SS[SS.indexOf(S) + 1],
    sap = ke ? undefined : A.upcomingOf(CID).find((x) => +x.no > +S.no) /* hết bài đã mở, bài kế đang soạn: màn Bài sắp mở chỉ lối học tiếp */,
    sai = A.mistakes ? A.mistakes.count(S) : 0,
    tuCham = S.parts.some((p, i) => p.pages.some(A.selfMark) || Object.keys((L.parts[i] || {}).sf || {}).length),
    mq = A.mq!;
  return (
    <>
      <div className="exh flex items-center flex-wrap gap-2.5">
        <span className="tag up" style={{ background: 'var(--pur)', color: '#fff' }}>
          {chu('lsEndK', 'Cuối bài học')}
        </span>
        <b>{tenCuoi(M)}</b>
      </div>
      <BaiThayGiao M={M} />
      {sai ? (
        <div className="card ws-nudge flex items-center gap-3.5 px-4 py-3.5 text-inherit no-underline max-640:flex-wrap [&>div]:flex-1 [&>div]:min-w-0">
          <span className="ico">
            <Icon ve="redo" s={20} />
          </span>
          <div>
            <b>{`Bạn còn ${sai} câu sai trong bài này`}</b>
            <p className="muted">Bạn xem lại đáp án và giải thích, rồi làm lại cho chắc trước khi sang bài mới.</p>
          </div>
          <button className="btn b-o" data-notes={S.id + ':wrong'} aria-haspopup="dialog">
            Làm lại câu sai
          </button>
        </div>
      ) : null}
      <div className="card pad stack">
        <div className="chips" style={{ justifyContent: 'flex-start' }}>
          <span>{chu('lsPhanN', 'Xong {a}/{b} phần').replace('{a}', String(st.pXong)).replace('{b}', String(NP))}</span>
          {st.qN ? <span>{`Đúng ${st.qOk}/${st.qN}${cauCham({ n: tuCham ? 1 : 0 })}`}</span> : null}
          {S.parts.map((p, i) => {
            const xong = M.PS(i).done || M.PS(i).topDone;
            return (
              <span key={i} className={xong ? 't-grn' : ''} style={xong ? { background: 'var(--grnT)', color: 'var(--grnI)' } : undefined}>
                {`${i + 1}. ${A.partType(p) || p.title || p.name}`}
              </span>
            );
          })}
        </div>
        {A.hw && A.hw.name(S) && S.self.length ? <h3 className="pg-h3">{chu('lsSelf', 'Tự đánh giá')}</h3> : null}
        <div className="flex flex-col" role="list">
          {S.self.map((r, i) => (
            <div key={i} className={'self-row grid grid-cols-[1fr_auto] items-center gap-y-1.5 gap-x-4 px-0 py-3.5 [border-top:1px_solid_var(--line)] first:[border-top:0] first:pt-1 max-640:grid-cols-[1fr]' + (L.self[i] === 0 ? ' unsure' : '')} role="listitem">
              <p className="m-0 text-[15.5px] leading-[1.45] text-ink">{r[0]}</p>
              <div className="sh-seg self-seg self-center max-640:[justify-self:start] [&_button]:inline-flex [&_button]:items-center [&_button]:gap-1.25 [&_button]:whitespace-nowrap" role="radiogroup" aria-label={'Tự đánh giá: ' + r[0]}>
                {([1, 0] as const).map((v) => (
                  <button key={v} type="button" role="radio" data-self={`${i}:${v}`} aria-checked={L.self[i] === v} onClick={() => M.tuDanhGia(i, v)}>
                    {L.self[i] === v ? <Icon ve="check" s={14} /> : null}
                    {String(A.rule(v ? 'selfYes' : 'selfNo'))}
                  </button>
                ))}
              </div>
              {r[1] ? (
                <p className="self-tip col-span-full flex gap-1.5 items-start m-0 leading-[1.45] text-15 text-ink2 [&>svg]:flex-none [&>svg]:mt-0.5 [&_b]:font-semibold">
                  <Icon ve="bulb" s={14} />
                  <span>
                    <b>{String(A.rule('selfTip'))}</b>
                    {' ' + r[1]}
                  </span>
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </div>
      <div className="card pad stack ask-teacher">
        <b>{mq.tx('selfTitle')}</b>
        <p className="muted" style={{ fontSize: 14 }}>
          {mq.tx('selfText', { btn: mq.cfg().qBtn || '' })}
        </p>
        <div className="row">
          {/* data-act="askmentor": máy nghe chung với nút Hỏi Mentor ở từng câu (may.ts, bam) */}
          <button className="btn b-o ask-btn" data-act="askmentor" data-tour-at="ask-mentor-self">
            <Icon ve="chat" s={16} />
            {' ' + mq.tx('selfBtn')}
          </button>
          {L.done ? null : (
            <button className="btn b-r" data-act="finish" onClick={M.hoanThanh}>
              Hoàn thành bài học
            </button>
          )}
        </div>
      </div>
      {L.done ? (
        <div className="card pad ses-next flex items-center justify-between gap-y-3 gap-x-5 flex-wrap [&_b]:inline-flex [&_b]:items-center [&_b]:gap-2 [&_b]:text-17">
          <div>
            <b>
              <Icon ve="check" s={18} />
              {' ' + chu('lsSesDone', 'Bạn đã hoàn thành Bài {n}').replace('{n}', String(S.no))}
            </b>
            <ConBaiNop M={M} />
          </div>
          <div className="row">
            <a className="btn b-o" href="#/">
              {chu('lsHome', 'Về Trang chủ')}
            </a>
            {ke && A.sessionOpen(CID, ke.id) ? (
              <a className="btn b-r" href={A.url.lesson(ke.id)}>
                {'Sang Bài ' + ke.no}
              </a>
            ) : sap ? (
              <a className="btn b-r" href={`#/khoa-hoc/${CID}/buoi-${sap.no}`}>
                {A.uiTx('sesSoonT', { n: sap.no })}
              </a>
            ) : (
              <a className="btn b-r" href={'#/khoa-hoc/' + CID}>
                {chu('lsToCourse', 'Xem các bài của khóa')}
              </a>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}
