import type { ReactNode } from 'react';
import { A } from '../nen/app';
import { Be, Icon, MoDau } from '../nen/chung';
import { C, CauDam, HinhMentor, noi, phongCua, Q, T, tenPhongChon, useMoiGiay } from './chung';
import type { DuLieu, Luot, Quyen } from './kieu';
import type { MayMentor } from './may';
import { DongMic, OCauHoi } from './OCauHoi';
import { Z } from './phong-zoom';
import { DongHoLuot, NoiDungHoi, TrongPhong } from './TrongPhong';

/* Thẻ chính của trang Hỏi Mentor theo trạng thái: chưa có gói, ghi câu hỏi, đang chờ, đến lượt, trong phòng */
type P = { m: MayMentor; d: DuLieu };
const Bao = ({ ve = 'clock', tot, nut, children }: { ve?: string; tot?: boolean; nut?: ReactNode; children: ReactNode }) => (
  <div className={'mq-warn' + (tot ? ' ok' : '')} role={tot ? undefined : 'status'}>
    <Icon ve={ve} s={16} /> <span>{children}</span>
    {nut}
  </div>
);
/* Lượt vừa khép lại (trong 2 giờ): xong, lỡ lượt, hết ca, mất kết nối */
function LuotVuaXong({ m, d }: P) {
  const L = Q.lastMine(d);
  if (!L || ['wait', 'call', 'in'].includes(L.status) || Date.now() - (L.endAt || 0) > 2 * 36e5) return null;
  const xepLai = (
    <button type="button" className="btn btn-sm b-r" data-mqa="requeue" onClick={() => m.xepLai(L)}>
      {T('lostBtn')}
    </button>
  );
  if (L.status === 'done' && L.lost)
    return (
      <Bao ve="bell" nut={xepLai}>
        {noi([T('lostTitle') + '.', L.usedSession && T('nDoneSes')], ' ')}
      </Bao>
    );
  if (L.status === 'done')
    return (
      <div className="mup-ok mq-note-ok flex gap-2 items-start text-14">
        <Icon ve="check" s={16} />{' '}
        <span>
          {noi(
            [
              T('nDone', { room: Q.roomLabel(phongCua(L.room)), time: Q.hm(L.endAt) }),
              L.usedSession && T('nDoneSes'),
              L.endWhy === 'time' && T('nTime'),
              T('nAgain'),
            ],
            ' ',
          )}
        </span>
      </div>
    );
  if (L.status === 'skip') return <Bao ve="bell">{L.endWhy === 'nocall' ? T('nNoCall', { n: C().maxCalls || 2 }) : T('nSkip')}</Bao>;
  if (L.endWhy !== 'closed') return null;
  /* Hết ca lúc đang chờ. Ca khác vừa mở lại: xếp hàng lại ngay được; chưa ghi câu hỏi thì mời viết để Mentor trả lời.
     Chưa có phòng mở thì ô Nhắn câu hỏi nằm ngay bên dưới, không lặp nút */
  const S = Q.nowSlot(),
    trong = Q.noQ(L.text),
    R = Q.right(),
    gap = S && R.ok && !Q.late('');
  return (
    <Bao
      nut={
        gap ? (
          xepLai
        ) : trong && S && (R.text || Q.freeLeft() > 0) ? (
          <button type="button" className="btn btn-sm b-r" data-mqa="reask" onClick={() => m.hoiNgay(T('qxBtn'))}>
            {T('qxBtn')}
          </button>
        ) : null
      }
    >
      {T(trong ? (gap ? 'nBackOpen' : 'nClosedNo') : 'nClosed', { next: Q.askTxt(trong ? undefined : L.endAt) })}
    </Bao>
  );
}

const NutMua = ({ chinh }: { chinh?: boolean }) => (
  <button className={'btn ' + (chinh ? 'b-r' : 'b-o')} data-shop="mentor">
    {T('bShop')}
  </button>
);
const HINH = <HinhMentor className="w-65 max-w-full max-640:w-24 max-640:mt-3 max-640:mr-3" />;
/* Chưa có gói (hoặc chỉ còn ngày quà mà đang ngoài giờ): nói rõ vì sao, cách có gói, còn bao nhiêu câu thử và gửi thử ngay trên trang */
function ChuaCoGoi({ m, R }: { m: MayMentor; R: Quyen }) {
  const thu = Q.freeLeft(),
    qua = R.gift && R.ok,
    nutThu = (chinh: boolean) => (
      <button className={'btn ' + (chinh ? 'b-r' : 'b-o')} data-mqa="try" onClick={() => m.hoiNgay(T('bTry'))}>
        <Icon ve="chat" s={chinh ? 18 : 16} /> {T('bTry')}
      </button>
    ),
    M = A.mentor ? A.mentor() : null,
    daHet = !!M && !R.cho && ((M.total || 0) > 0 || !!M.unl) /* từng có gói, nay đã dùng hết hoặc hết hạn */,
    cachMua = () => T('nrHow', { han: A.MENTOR_VALID });
  /* Còn ngày Mentor mà gói app hết hạn: gia hạn app là dùng tiếp */
  if (R.cho && !R.pend)
    return (
      <MoDau hinh={HINH}
        tour="mq-main"
        mood="think"
        ten={T('hanTitle', { n: R.left })}
        phu={A.units().length ? T(R.thang ? 'hanTextM' : 'hanText', { han: A.MENTOR_VALID }) : T('hanText0')}
        nut={
          A.units().length ? (
            <button className="btn b-r" data-shop="app">
              {T('hanBtn')}
            </button>
          ) : (
            <a className="btn b-r" href="#/chon-lo-trinh">
              {T('hanBtn0')}
            </a>
          )
        }
      />
    );
  /* Còn câu hỏi thử: đó là việc làm được ngay, đứng đầu trang; mua gói là lối phụ */
  if (!R.pend && !qua)
    return thu > 0 ? (
      <MoDau hinh={HINH}
        tour="mq-main"
        ten={T('hzTry', { n: thu })}
        phu={T(Q.nowSlot() ? 'hzTryS' : 'hzTryOff', { next: Q.askTxt() })}
        nut={
          <>
            {nutThu(true)}
            <NutMua />
          </>
        }
      />
    ) : (
      <MoDau hinh={HINH} tour="mq-main" mood="think" tren={T('eyebrow')} ten={T(daHet ? 'nrOver' : 'nrTitle')} phu={cachMua()} nut={<NutMua chinh />} />
    );
  return (
    <section className="card empty mq-buy" data-tour-at="mq-main">
      <Be mood="think" s={80} />
      <h2>{T(qua ? 'grTitle' : 'nrTitle')}</h2>
      <p className="muted">{R.pend ? T('nrPend', { n: R.pend }) : T('grText', { n: R.left })}</p>
      {R.pend ? null : <p className="muted">{thu > 0 ? T('nrFree', { n: thu }) : T('nrFreeOut')}</p>}
      <div className="row" style={{ justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
        {!R.pend && thu > 0 ? nutThu(false) : null}
        {R.pend ? (
          <button className="btn b-r" data-mentorstart="">
            {T('bStart')}
          </button>
        ) : (
          <NutMua chinh />
        )}
      </div>
    </section>
  );
}

const NutRoi = ({ m, e, nho }: { m: MayMentor; e: Luot; nho?: boolean }) => (
  <button className={'btn b-o' + (nho ? ' btn-sm' : '')} data-mqa="leave" onClick={() => m.roiHang(e)}>
    {T('bLeave')}
  </button>
);
function DangXepHang({ m, d, e }: P & { e: Luot }) {
  if (m.sua)
    return (
      <section className="card pad stack" data-tour-at="mq-main">
        <div className="sec-h">
          <h2>{T('hEdit')}</h2>
        </div>
        <OCauHoi m={m} truc />
      </section>
    );
  const S = Q.nowSlot(),
    E = Q.estimate(d, e.id),
    kemPhong = Q.rooms().length > 1 && !Q.shut(e);
  return (
    <section className="card pad stack mq-wait" data-tour-at="mq-main">
      <p className="muted">{T('wHow', { s: C().callSecs || 30, n: C().maxCalls || 2 })}</p>
      {e.back ? (
        <Bao ve="check" tot>
          {T('wBack')}
        </Bao>
      ) : null}
      {S && (Q.lateMine(d, e) || (E ? E.start : Date.now()) > S.end) ? (
        <div className="mq-warn">
          <Icon ve="clock" s={16} /> <span>{T('wLate', { time: Q.hm(S.end), next: Q.nextTxt() })}</span>
        </div>
      ) : null}
      {kemPhong ? (
        <p className="flex items-center gap-2 text-mute text-14 [&_b]:text-ink">
          <Icon ve="video" s={16} />{' '}
          <span>
            <CauDam khoa="wRoom" o="room">
              <b>{tenPhongChon(e.want)}</b>
            </CauDam>
            {e.moved ? ' · ' + T('wMoved') : null}
          </span>
        </p>
      ) : null}
      <div className="mq-q flex flex-col items-start gap-2 px-3.5 py-3 rounded-12 bg-soft2 border border-line [&_p]:whitespace-pre-line [&_p]:text-15">
        <NoiDungHoi e={e} />
      </div>
      <DongMic />
      <div className="row" style={{ justifyContent: 'flex-start', gap: 8 }}>
        <button
          className="btn b-o btn-sm"
          data-mqa="edit"
          onClick={() => {
            m.batSua(e);
            A.rerenderView();
          }}
        >
          <Icon ve="pen" s={16} /> {T('bEditQ')}
        </button>
        {kemPhong && !e.moved ? (
          <button className="btn b-o btn-sm" data-mqa="move" data-tour-at="mq-move" onClick={() => m.hoiChuyenPhong(e)}>
            {T('bMove')}
          </button>
        ) : null}
        <NutRoi m={m} e={e} nho />
      </div>
    </section>
  );
}

/* Lỗi mở Zoom: chỉ báo ngay trong trang kèm nút Thử lại */
const LoiZoom = () =>
  Z.loi ? (
    <div className="mq-dev bad" role="alert">
      <Icon ve="videoOff" s={16} />{' '}
      <span>
        {T('zErr')}
        {Z.loi !== '-' ? (
          <>
            {' '}
            <small className="muted">{`(${Z.loi})`}</small>
          </>
        ) : null}
        <br />
        <small>{T('zErrTip')}</small>
      </span>
    </div>
  ) : null;
const NutVao = ({ m, e, chu }: { m: MayMentor; e: Luot; chu: string }) => (
  <button className="btn b-r max-640:w-full" data-mqa="enter" disabled={Z.dangMo} onClick={() => m.vaoPhong(e)}>
    <Icon ve="video" s={18} /> {T(Z.dangMo ? 'cOpening' : Z.loi ? 'zRetry' : chu)}
  </button>
);
const DemGoi = ({ e }: { e: Luot }) => {
  useMoiGiay();
  return <b data-mq-cd="">{Math.max(0, Math.ceil(((C().callSecs || 30) * 1000 - (Date.now() - e.callAt!)) / 1000))}</b>;
};
/* Chỉ có 30 giây để bấm: khối này đứng trên cùng trang bằng order, không đổi thứ tự thẻ (đổi thì khung Zoom bị nạp lại) */
function DenLuot({ m, e }: { m: MayMentor; e: Luot }) {
  const lan = C().maxCalls || 2;
  return (
    <section className="[order:-1] card pad stack mq-call bg-[color-mix(in_srgb,var(--acT)_60%,var(--card,#fff))]" data-tour-at="mq-main">
      <div className="v-head flex items-center gap-4.5">
        <Be mood="combo" s={72} />
        <div>
          <div className="eyebrow">{T('cEyebrow', { n: e.calls, m: lan })}</div>
          <h2>{T('cTitle', { room: Q.roomLabel(phongCua(e.room)) })}</h2>
          <p className="muted">
            <CauDam khoa="cText" o="s" v={{ n: lan }}>
              <DemGoi e={e} />
            </CauDam>
          </p>
        </div>
      </div>
      <LoiZoom />
      <div className="row" style={{ justifyContent: 'flex-start', gap: 8 }}>
        <NutVao m={m} e={e} chu="cEnter" />
        <NutRoi m={m} e={e} />
      </div>
    </section>
  );
}
/* Lượt đang chạy mà khung Zoom chưa mở (vừa tải lại trang, Zoom lỗi): nút vào lại phòng */
function VaoLai({ m, e }: { m: MayMentor; e: Luot }) {
  const trong = Q.noQ(e.text) && !(e.files || []).length && !(e.ctx && (e.ctx.where || e.ctx.q)) && (!e.skill || e.skill === T('skillAny'));
  return (
    <>
      <section className="card pad stack mq-call bg-[color-mix(in_srgb,var(--acT)_60%,var(--card,#fff))]" data-tour-at="mq-main">
        <div className="v-head flex items-center gap-4.5">
          <Be mood="combo" s={72} />
          <div>
            <div className="eyebrow">{T('zLinkEyebrow', { room: Q.roomLabel(phongCua(e.room)) })}</div>
            <h2>{T('zLinkTitle')}</h2>
            <p className="muted">{T('zLinkText')}</p>
            <DongHoLuot e={e} nhat />
          </div>
        </div>
        <LoiZoom />
        <div className="row" style={{ justifyContent: 'flex-start', gap: 8 }}>
          <NutVao m={m} e={e} chu="zReopen" />
          <button className="btn b-o" data-mqa="end" onClick={() => m.ketThuc(e)}>
            {T('zDone')}
          </button>
        </div>
      </section>
      {trong ? null : (
        <section className="card pad mq-q flex flex-col items-start gap-2 px-3.5 py-3 rounded-12 bg-soft2 border border-line [&_p]:whitespace-pre-line [&_p]:text-15">
          <div className="eyebrow">{T('qSent')}</div>
          <NoiDungHoi e={e} trong="qNoneH" />
        </section>
      )}
    </>
  );
}

export function TheChinh({ m, d }: P) {
  const R = Q.right(),
    e = Q.mine(d),
    S = Q.nowSlot();
  if (C().on === false)
    return (
      <section className="card empty" data-tour-at="mq-main">
        <Be mood="think" s={72} />
        <p className="muted">{T('pausedMain', { btn: C().qBtn || '' })}</p>
      </section>
    );
  if (e && (Z.trong ? e.status !== 'wait' : e.status === 'in' && !Q.api())) return <TrongPhong m={m} e={e} />;
  if (e && e.status === 'in') return <VaoLai m={m} e={e} />;
  if (e && e.status === 'call') return <DenLuot m={m} e={e} />;
  if (e) return <DangXepHang m={m} d={d} e={e} />;
  /* Không còn quyền gặp Zoom, hoặc chỉ còn ngày quà mà đang ngoài giờ (ngày quà không mở nhắn hỏi không giới hạn) */
  if (!R.ok || (!S && !R.text))
    return (
      <>
        <LuotVuaXong m={m} d={d} />
        <ChuaCoGoi m={m} R={R} />
      </>
    );
  /* Nhận lượt cuối: ca sắp hết và hàng đã đủ người kịp gặp thì không cho xếp hàng, mời nhắn câu hỏi (máy chủ tính lại liên tục, có chỗ trống là mở lại) */
  const muon = S ? Q.late(m.F.want || '') : null,
    truc = !!S && !muon,
    chiNhac = !!muon && !R.text;
  return (
    <>
      <LuotVuaXong m={m} d={d} />
      <section className="card pad stack" data-tour-at="mq-main">
        {chiNhac ? null : (
          <div className="sec-h">
            <h2>{T(truc ? 'hJoin' : 'hAsk')}</h2>
          </div>
        )}
        {muon ? <Bao>{T('lateNo', { next: muon.next })}</Bao> : null}
        {truc || muon || !m.oMo ? null : <p className="muted">{C().offText || ''}</p>}
        <OCauHoi m={m} truc={truc} />
      </section>
    </>
  );
}
