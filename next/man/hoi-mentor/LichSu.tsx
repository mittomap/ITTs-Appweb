import { Fragment, useEffect, type ReactNode } from 'react';
import { A } from '../nen/app';
import { Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { C, ChuHoi, coKyNang, DsTep, mmss, noi, phongCua, Q, T } from './chung';
import { docLichSu, ghiChu, luotCu } from './ghi-chu';
import type { CauHoi, DuLieu, Luot } from './kieu';
import type { MayMentor } from './may';
import { TuMentor } from './TrongPhong';

/* Lịch sử: câu hỏi qua tin nhắn, các lượt đã gặp Mentor (ngày, Mentor, số phút, bài giao, ghi chú), ngày được cộng bù. Nhóm theo ngày, dài thì bấm Xem thêm */
export type Loc = 'all' | 'turn' | 'ask';
const Dong = ({ cls, dau, nho, children }: { cls?: string; dau: ReactNode; nho: string; children?: ReactNode }) => (
  <li className={'mq-h flex flex-col items-start gap-1 px-0 py-2.5 [border-bottom:1px_solid_var(--line)] last:[border-bottom:0] [&_p]:whitespace-pre-line [&_p]:text-15' + (cls || '')}>
    <div className="row">
      {dau}
      <small className="muted mq-hm">{nho}</small>
    </div>
    {children}
  </li>
);
const TU: Record<string, string> = { queue: 'hFromQ', note: 'hFromNote', tutor: 'hFromTutor' };
function DongHoi({ m, a }: { m: MayMentor; a: CauHoi }) {
  const tre = Q.askLate(a),
    tu = TU[a.from || ''] || (a.trial && 'hTrial'),
    nut = (viec: string, ve: string, chu: string, bam: (q: CauHoi) => void) => (
      <button className="btn btn-sm b-o" data-mqk={viec + '|' + a.id} onClick={() => bam(a)}>
        <Icon ve={ve} s={15} /> {T(chu)}
      </button>
    );
  return (
    <Dong
      dau={
        <>
          <span className="tag t-blu">{a.skill || 'Câu hỏi'}</span>
          {a.status === 'ans' ? (
            <span className="tag t-grn">{T('sAns')}</span>
          ) : a.status === 'off' ? (
            <span className="tag t-gray">{T('sOff')}</span>
          ) : (
            <>
              <span className={'tag ' + (A.auth?.trial ? 't-gray' : 't-amb')}>{A.auth?.trial ? A.uiTx('tryMqTag', {}) : T('sNew')}</span>
              {tre || A.auth?.trial ? null : <small className="muted mq-hm">{T('aWhen', { next: Q.askTxt(a.at) })}</small>}
            </>
          )}
        </>
      }
      nho={noi([T('hSent', { time: Q.when(a.at) }), tu && T(tu)])}
    >
      <Html h={Q.ctxHTML(a.ctx)} />
      <p>{a.text}</p>
      <DsTep ds={a.files} />
      <Html h={Q.threadHTML(a)} />
      {tre && !A.auth?.trial ? (
        <div className="flex items-center gap-2.5 flex-wrap bg-acT rounded-12 px-3 py-2.5 mt-2 [&_p]:m-0 [&_p]:flex-[1_1_200px]">
          <p>{A.uiTx('mqLate')}</p>
          {A.zaloNo() ? (
            <button
              type="button"
              className="btn btn-sm b-o"
              data-mqtre=""
              onClick={() => A.zaloGo(A.uiTx('mqLateZ'), [], '', { ask: A.uiTx('mqLateAsk'), end: A.uiTx('zmCheck') })}
            >
              <Icon ve="zalo" s={16} /> {A.uiTx('hbZalo')}
            </button>
          ) : null}
        </div>
      ) : null}
      {a.status === 'off' ? null : (
        <div className="row mq-hacts">
          {a.status === 'ans' ? (
            nut('more', 'chat', 'bMore', (q) => m.hoiThem(q))
          ) : (
            <>
              {nut('edit', 'pen', 'bEdit', (q) => m.suaCau(q))}
              {nut('add', 'plus', 'bAdd', (q) => m.boSung(q))}
              {nut('off', 'x', 'bOff', (q) => m.rutCau(q))}
            </>
          )}
        </div>
      )}
    </Dong>
  );
}
function DongLuot({ e }: { e: Luot }) {
  const cuaMinh = ghiChu(e.id),
    gap = e.status === 'done';
  return (
    <Dong
      dau={
        <>
          {coKyNang(e) ? <span className="tag t-blu">{e.skill}</span> : null}
          {gap && e.lost ? (
            <span className="tag t-amb">{T('hLost')}</span>
          ) : gap ? (
            <span className="tag t-grn">
              <Icon ve="video" s={13} /> {T('hMet')}
            </span>
          ) : (
            <span className="tag t-gray">{Q.skipTx(e)}</span>
          )}
          {e.usedSession ? <span className="tag t-gray">{T('hUsed')}</span> : null}
        </>
      }
      nho={noi([
        e.mtn ? T('hWith', { who: e.mtn }) : Q.roomLabel(phongCua(e.room)),
        Q.when(e.inAt || e.at),
        gap && +(e.used || 0) > 0 && T('hDur', { t: mmss(+e.used!) }),
      ])}
    >
      {Q.noQ(e.text) ? null : <ChuHoi e={e} />}
      {e.tip || (e.docs || []).length || (e.hw && e.hw.t) ? (
        <div className="mq-ans self-stretch px-3.5 py-2.5 bg-grnT rounded-10 flex flex-col gap-1">
          <b>{T('hTip', { who: e.noteBy || 'Mentor' })}</b>
          {e.tip ? <p>{e.tip}</p> : null}
          <TuMentor e={e} />
        </div>
      ) : null}
      {cuaMinh ? (
        <div className="mq-ans self-stretch px-3.5 py-2.5 bg-grnT rounded-10 flex flex-col gap-1 mq-mynote">
          <b>{T('tlNoteH')}</b>
          <p>{cuaMinh}</p>
        </div>
      ) : null}
    </Dong>
  );
}
const nhom = (t: number) => {
  const n = Math.round((Date.parse(Q.vday()) - Date.parse(Q.vday(t))) / 864e5);
  return n <= 0 ? 'gToday' : n === 1 ? 'gYest' : n < 7 ? 'gWeek' : n < 30 ? 'gMonth' : 'gOld';
};
export function LichSu({ m, d, loc, doiLoc }: { m: MayMentor; d: DuLieu; loc: Loc; doiLoc: (k: Loc, nut: Element) => void }) {
  useEffect(() => docLichSu(() => /^#\/hoi-mentor/.test(A.loc.hash) && A.rerenderView()));
  type Muc = { t: number; k: string; ve: ReactNode };
  const hoi: Muc[] = d.asks.filter((a) => a.me).map((a) => ({ t: a.at, k: 'a' + a.id, ve: <DongHoi m={m} a={a} /> })),
    daCo = new Set<string>(),
    luot = d.list.concat(d.hist, luotCu()).filter((e) => {
      if (!e.me || !['done', 'skip'].includes(e.status) || daCo.has(e.id)) return false;
      daCo.add(e.id);
      return true;
    }),
    gap = luot.filter((e) => e.status === 'done'),
    /* Trung tâm cộng bù ngày: số ngày, lý do, người cộng, giờ */
    bu: Muc[] = (d.cred || [])
      .filter((c) => c.me)
      .map((c) => ({
        t: c.at,
        k: 'c' + c.at,
        ve: (
          <Dong
            cls=" mq-cred"
            dau={
              <span className="tag t-grn">
                <Icon ve="plus" s={13} /> {T('hCred', { n: c.n || 1 })}
              </span>
            }
            nho={noi([c.by, Q.when(c.at)])}
          >
            {c.why ? <p>{c.why}</p> : null}
          </Dong>
        ),
      })),
    cacLuot: Muc[] = luot.map((e) => ({ t: e.endAt || e.at, k: 'e' + e.id, ve: <DongLuot e={e} /> })),
    ds = (loc === 'turn' ? cacLuot.concat(bu) : loc === 'ask' ? hoi : hoi.concat(cacLuot, bu)).sort((a, b) => b.t - a.t),
    coLoc = hoi.length + luot.length > 0;
  if (!ds.length && !coLoc && !Q.right().ok) return null; /* chưa hỏi lần nào, chưa có gói: không bày khung trống */
  const tong = gap.reduce((t, e) => t + (+(e.used || 0) || 0), 0),
    trang = A.pager('mq-hist', ds, {
      per: Math.max(3, C().histPer || 5),
      key: loc,
      don: 'pgkMuc',
    });
  let cu = '';
  return (
    <section className="stack" data-tour-at="mq-asks">
      <div className="sec-h">
        <h2>{T('hTitle')}</h2>
        {coLoc ? (
          <div className="sh-seg mq-h-seg" role="tablist" aria-label={T('hTitle')}>
            {(
              [
                ['all', 'hTabAll'],
                ['turn', 'hTabTurn'],
                ['ask', 'hTabAsk'],
              ] as const
            ).map(([k, chu]) => (
              <button type="button" role="tab" key={k} data-mqhtab={k} aria-selected={loc === k} onClick={(ev) => doiLoc(k, ev.currentTarget)}>
                {T(chu)}
              </button>
            ))}
          </div>
        ) : null}
      </div>
      {ds.length ? (
        <>
          <ul className="card pad mq-hist" data-pgl="mq-hist">
            {/* dòng tổng nằm trong khung danh sách: đổi lọc không đẩy khung xuống */}
            {loc === 'turn' && gap.length ? (
              <li className="mq-h-sum muted">{T('hSum', { n: gap.length, m: tong < 6e4 ? T('hUnder1') : Math.round(tong / 6e4) })}</li>
            ) : null}
            {trang.rows.map((x) => {
              const g = nhom(x.t),
                dau = g !== cu;
              cu = g;
              return [
                dau ? (
                  <li className="mq-hg eyebrow" key={g}>
                    {T(g)}
                  </li>
                ) : null,
                <Fragment key={x.k}>{x.ve}</Fragment>,
              ];
            })}
          </ul>
          <Html h={trang.html} />
        </>
      ) : (
        <div className="card empty">
          <p className="muted">{T(loc === 'turn' ? 'hTurnEmpty' : loc === 'ask' ? 'hAskEmpty' : 'hEmpty')}</p>
        </div>
      )}
    </section>
  );
}
