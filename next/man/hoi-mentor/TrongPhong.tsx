import { useEffect, useLayoutEffect, useReducer, useRef, useState } from 'react';
import { A } from '../nen/app';
import { Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { ChuHoi, coKyNang, dienThoai, DsTep, mmss, phongCua, Q, sapHet, soPhong, T, useMoiGiay } from './chung';
import { ghi, ghiChu, ngheGhiChu, trangThaiGhiChu } from './ghi-chu';
import type { Luot } from './kieu';
import type { MayMentor } from './may';
import { Z } from './phong-zoom';

/* Đồng hồ lượt */
export function DongHoLuot({ e, nhat }: { e: Luot; nhat?: boolean }) {
  useMoiGiay();
  const dung = Q.paused(e),
    chu = Z.choDuyet && e.status !== 'in' ? 'tHeld' : e.status !== 'in' ? 'tEntering' : dung ? (e.pz === 'm' ? 'tPauseM' : 'tPauseS') : 'tLeft';
  return (
    <span
      className={'mq-z-t inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2A2E37] text-white font-bold [font-variant-numeric:tabular-nums]' + (nhat ? ' lite' : '') + (e.status !== 'in' ? '' : dung ? ' pause' : sapHet(e) ? ' warn' : '')}
      data-mq-turn={e.status === 'in' ? '' : undefined}
    >
      <Icon ve="timer" s={15} /> <span>{T(chu, { s: mmss(Q.turnLeft(e)) })}</span>
    </span>
  );
}

/* Tài liệu, bài luyện Mentor gửi trong lượt (cột công cụ trong phòng và lịch sử). Chỉ đọc tip, docs, hw, không bao giờ đọc ghi chú riêng của Mentor */
export function TuMentor({ e }: { e: Luot }) {
  const h = e.hw,
    dang = h && h.t && A.QTYPES[h.t];
  return (
    <>
      {h && dang ? (
        <p className="mq-hw">
          <b>{T('hwLabel')}:</b> {A.uiTx('hwItem', { dang: dang.name, n: h.n })}
          {h.due ? ' · ' + A.uiTx('hwDue', { ngay: h.due.slice(8, 10) + '/' + h.due.slice(5, 7) }) : null}
          {h.msg ? (
            <>
              <br />
              {h.msg}
            </>
          ) : null}{' '}
          <a
            className="btn btn-sm b-o"
            href={'#/luyen-tap/bai-mentor/' + encodeURIComponent(e.id + '-' + (h.at || 0))}
            {...(e.status === 'in' ? { target: '_blank', rel: 'noopener' } : {})}
          >
            {A.uiTx('hwGo')}
          </a>
        </p>
      ) : null}
      {(e.docs || []).length ? (
        <ul className="mq-docs m-0 p-0 [list-style:none] flex flex-col gap-1">
          {e.docs!.map((z, i) => (
            <li key={i}>
              <a href={z.u} target="_blank" rel="noopener">
                <Icon ve="clip" s={13} /> {z.t || z.u}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
}
export const NoiDungHoi = ({ e, trong }: { e: Luot; trong?: string }) => (
  <>
    {coKyNang(e) ? <span className="tag t-blu">{e.skill}</span> : null}
    <Html h={Q.ctxHTML(e.ctx)} />
    <ChuHoi e={e} trong={trong} />
    <DsTep ds={e.files} />
  </>
);

function OGhiChu({ e }: { e: Luot }) {
  const [go, dat] = useState<string | null>(null),
    ve = useReducer((n: number) => n + 1, 0)[1];
  useEffect(() => ngheGhiChu(ve), []);
  const st = trangThaiGhiChu(e.id);
  return (
    <>
      <label className="vh" htmlFor="mq-mynote">
        {T('tlNote')}
      </label>
      <textarea
        id="mq-mynote"
        className="mq-tl-note"
        data-mqmynote={e.id}
        rows={6}
        placeholder={T('tlNotePh')}
        value={go ?? ghiChu(e.id)}
        onChange={(ev) => {
          dat(ev.target.value);
          ghi(e.id, ev.target.value);
        }}
      />
      <small className="muted min-h-[1em]">{st ? T(st) : ''}</small>
    </>
  );
}
/* Cột công cụ cạnh video: Câu hỏi của bạn, Từ Mentor, Ghi chú. Máy tính: cột phải; điện thoại: dưới video.
   Mentor gửi gì trong lượt thì chấm đỏ trên thẻ Từ Mentor, máy tính tự chuyển sang thẻ đó lần đầu. Nhớ theo lượt: Zoom lỗi rồi vào lại vẫn ở thẻ cũ */
type The = 'q' | 'm' | 'n';
const NHO: Record<string, { the: The; xem: number; tuChuyen?: boolean }> = {};
function CongCu({ e }: { e: Luot }) {
  const ve = useReducer((n: number) => n + 1, 0)[1],
    /* Không ghi câu hỏi, không kèm file: mở sẵn thẻ Ghi chú (thẻ Câu hỏi gần như trống) */
    G = (NHO[e.id] = NHO[e.id] || { the: Q.noQ(e.text) && !(e.files || []).length && !e.ctx ? 'n' : 'q', xem: 0 }),
    n = (e.docs || []).length + (e.hw && e.hw.t ? 1 : 0);
  useLayoutEffect(() => {
    if (n > G.xem && G.the === 'q' && !G.tuChuyen && !dienThoai()) Object.assign(G, { tuChuyen: true, the: 'm' });
    if (G.the === 'm' && G.xem !== n) {
      G.xem = n;
      ve();
    }
  }, [n]);
  const nut = (k: The, chu: string) => (
    <button
      type="button"
      role="tab"
      data-mqtab={k}
      aria-selected={G.the === k}
      onClick={() => {
        G.the = k;
        if (k === 'm') G.xem = n;
        ve();
      }}
    >
      {T(chu)}
      {k === 'm' && n > G.xem ? (
        <>
          <span className="w-2 h-2 rounded-[50%] bg-red flex-none" aria-hidden="true" />
          <span className="vh">{T('tlNew')}</span>
        </>
      ) : null}
    </button>
  );
  return (
    <aside className="mq-tools bg-[color:var(--card,#fff)] text-ink rounded-14 p-3 flex flex-col gap-3 min-w-0 max-h-[640px] overflow-auto max-1080:max-h-none" aria-label={T('tlAria')}>
      <div className="sh-seg mq-tl-seg self-stretch" role="tablist">
        {nut('q', 'tlQ')}
        {nut('m', 'tlM')}
        {nut('n', 'tlNote')}
      </div>
      <div className="mq-tl-body flex flex-col gap-2.5 text-15 min-w-0 wrap-anywhere" role="tabpanel">
        {G.the === 'q' ? <NoiDungHoi e={e} /> : G.the === 'n' ? <OGhiChu e={e} /> : n ? <TuMentor e={e} /> : <p className="muted">{T('tlMEmpty')}</p>}
      </div>
    </aside>
  );
}

const DangNoi = ({ phong, chu }: { phong: string; chu: string }) => (
  <div className="mq-zheld" role="status">
    <span className="mq-zring relative grid place-items-center" aria-hidden="true">
      <i />
      <i />
      <i />
      <span className="mq-z-av w-24 h-24 rounded-[50%] grid place-items-center text-36 font-extrabold bg-ac text-white">{phong}</span>
    </span>
    <p>{T(chu)}</p>
  </div>
);
/* Chỗ đặt khung Zoom: khung do phong-zoom.ts tạo, React chỉ gắn vào, không vẽ lại, không gỡ */
function KhungZoom({ phong }: { phong: string }) {
  const cho = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (Z.khung && Z.khung.parentNode !== cho.current) cho.current!.appendChild(Z.khung);
  });
  return (
    <div id="mq-zslot" className="mq-zslot" ref={cho}>
      {Z.noi ? <DangNoi phong={phong} chu="zConn" /> : Z.choDuyet ? <DangNoi phong={phong} chu="zHeld" /> : null}
    </div>
  );
}
const NutPhong = ({ viec, tat, ve, chu, bam }: { viec: string; tat?: boolean; ve: string; chu: string; bam: () => void }) => (
  <button className={'mq-z-b' + (viec === 'end' ? ' end' : tat ? ' off' : '')} data-mqa={viec} aria-pressed={viec === 'end' ? undefined : !tat} onClick={bam}>
    <Icon ve={ve} s={20} />
    <small>{T(chu)}</small>
  </button>
);
/* Trong phòng: Zoom thật, hoặc khung gọi mô phỏng của bản mẫu */
export function TrongPhong({ m, e }: { m: MayMentor; e: Luot }) {
  const r = phongCua(e.room),
    ten = Q.roomLabel(r),
    that = Z.trong,
    doi = (k: 'mic' | 'cam') => () => {
      m[k] = !m[k];
      A.rerenderView();
    };
  return (
    <section className={'mq-zoom' + (that ? ' mq-zreal' : '')} data-tour-at="mq-main" aria-label={'Phòng Zoom ' + ten}>
      <div className="flex justify-between items-center gap-2.5 text-14 px-1 py-0.5">
        <span>
          <b>{ten}</b>
        </span>
        <DongHoLuot e={e} />
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_340px] gap-3 items-stretch max-1080:grid-cols-[1fr]">
        <div className="min-w-0 flex flex-col gap-2.5">
          {that ? (
            <KhungZoom phong={soPhong(r)} />
          ) : (
            <div className="mq-z-stage">
              <div className="mq-z-tile flex flex-col items-center gap-2.5 big">
                <span className="mq-z-av w-24 h-24 rounded-[50%] grid place-items-center text-36 font-extrabold bg-ac text-white">{soPhong(r)}</span>
                <small>{Q.mentorOf(r).name || 'Mentor'}</small>
              </div>
              <div className="mq-z-tile flex flex-col items-center gap-2.5 me">
                {m.cam ? (
                  <span className="mq-z-av w-24 h-24 rounded-[50%] grid place-items-center text-36 font-extrabold bg-ac text-white me">
                    {String(e.name || 'B')
                      .split(' ')
                      .pop()!
                      .charAt(0)}
                  </span>
                ) : (
                  <span className="text-[#A3A9B6]">
                    <Icon ve="videoOff" s={22} />
                  </span>
                )}
                <small>{T('zYou') + (m.mic ? '' : ' · ' + T('zMicOff'))}</small>
              </div>
            </div>
          )}
          <div className="flex justify-center gap-2.5 flex-wrap">
            {that ? null : (
              <>
                <NutPhong viec="mic" tat={!m.mic} ve={m.mic ? 'mic' : 'micOff'} chu={m.mic ? 'zMic' : 'zMicOn'} bam={doi('mic')} />
                <NutPhong viec="cam" tat={!m.cam} ve={m.cam ? 'video' : 'videoOff'} chu={m.cam ? 'zCam' : 'zCamOn'} bam={doi('cam')} />
              </>
            )}
            <NutPhong viec="end" ve="phoneOff" chu={that ? 'zEnd' : 'zLeave'} bam={() => m.ketThuc(e)} />
          </div>
          {that ? null : <p className="text-[12.5px] text-[#A3A9B6] text-center">{T('zDemo')}</p>}
        </div>
        <CongCu e={e} />
      </div>
    </section>
  );
}
