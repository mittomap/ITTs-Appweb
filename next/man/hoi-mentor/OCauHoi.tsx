import { useReducer, useState } from 'react';
import { A } from '../nen/app';
import { Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { veLai } from '../nen/man';
import { C, Q, T, tenPhongChon, useMoiGiay } from './chung';
import type { MayMentor } from './may';

/* Ô ghi câu hỏi: xếp hàng gặp Zoom (truc) thì câu hỏi không bắt buộc, nhắn hỏi thì cần viết. Ô thu lại tới khi học viên bấm muốn ghi */
const kb = (n: number) => (n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB');

function ChonPhong({ m }: { m: MayMentor }) {
  useMoiGiay();
  if (Q.rooms().filter(Q.roomOpen).length < 2) return null;
  return (
    <div className="field">
      <span className="text-14 font-semibold text-ink2" id="mq-rm-l">
        {T('wLabel')} <small className="muted">{T('wHint')}</small>
      </span>
      <div className="filters mq-sk flex-wrap overflow-visible" role="group" aria-labelledby="mq-rm-l" data-tour-at="mq-room">
        {m.phongChon(Q.read(false)).map((o) => (
          <button
            type="button"
            key={o.id}
            data-mqwant={o.id}
            aria-pressed={(m.F.want || '') === o.id}
            onClick={(ev) => {
              m.F.want = o.id;
              m.luu();
              veLai(ev.currentTarget);
            }}
          >
            {o.ten}
            {o.E ? (
              <>
                {' '}
                <small>{'· ' + (o.E.mins ? T('wAbout', { n: o.E.mins }) : T('wNow'))}</small>
              </>
            ) : null}
          </button>
        ))}
      </div>
    </div>
  );
}
/* Ô đồng ý gửi dữ liệu cho Mentor (luật BVDLCN 2025): chỉ hiện khi chưa tích, ngay trên nút gửi. Tích là lưu luôn (kèm thời điểm), lần sau không hỏi lại */
function DongY({ m }: { m: MayMentor }) {
  const [vuaTich, dat] = useState(false),
    co = Q.consent(),
    thieu = m.thieuDongY && !co;
  if (A.auth?.trial) return <p className="muted m-0 mt-0.5 text-13">{A.uiTx('tryMqNote', {})}</p>;
  if (co && !vuaTich) return null;
  return (
    <>
      <label className={'er-chk mq-consent text-13 text-ink2 mt-0.5 [&_input]:w-4.5 [&_input]:h-4.5 [&_input]:mt-0.25 [&_a]:text-inherit [&_a]:underline' + (thieu ? ' er-bad' : '')}>
        <input
          type="checkbox"
          data-mqconsent=""
          checked={co}
          aria-invalid={thieu || undefined}
          aria-describedby={thieu ? 'mq-cneed' : undefined}
          onChange={(ev) => {
            Q.consentSet(ev.target.checked);
            m.thieuDongY = false;
            dat(true);
          }}
        />
        <span>
          {T('cAgree')}{' '}
          <a href={T('cPolicyUrl')} target="_blank" rel="noopener">
            {T('cPolicy')}
          </a>
        </span>
      </label>
      {thieu ? (
        <p className="mq-err mq-cneed" id="mq-cneed" role="alert">
          {T('cNeed')}
        </p>
      ) : null}
    </>
  );
}
/* Mic, camera, thông báo: một dòng, dùng chung với Cổng Mentor (A.mq.devBox); bấm ở HoiMentor.tsx */
export const DongMic = () => (
  <Html h={Q.devBox({ tour: 'mq-dev', act: (k) => `data-mqa="${{ allow: 'devAllow', check: 'devCheck', noti: 'devNoti' }[k]}"` })} />
);

function ODangGo({ m, truc }: { m: MayMentor; truc: boolean }) {
  const F = m.F,
    ve = useReducer((n: number) => n + 1, 0)[1]; /* mỗi phím chỉ vẽ lại ô này, máy yếu gõ không bị chậm */
  return (
    <div className="field">
      <label htmlFor="mq-text">{T(truc ? 'fTextLive' : 'fText')}</label>
      <textarea
        id="mq-text"
        data-mq="text"
        rows={3}
        maxLength={800}
        placeholder={C().askPh || ''}
        value={F.text}
        onChange={(ev) => {
          F.text = ev.target.value;
          m.mo = true; /* xóa hết chữ thì ô vẫn mở */
          m.luu();
          ve();
        }}
      />
      <div className="flex flex-wrap gap-2 items-center">
        {F.files.map((f, i) => (
          <span className="mq-file" key={i + f.name}>
            <Icon ve="clip" s={13} /> {f.name} <small className="muted">{kb(f.size)}</small>
            <button
              type="button"
              className="ib mq-fx w-7 h-7 rounded-8"
              data-mqrm={i}
              aria-label={'Bỏ tệp ' + f.name}
              onClick={(ev) => {
                F.files.splice(i, 1);
                m.mo = true;
                m.luu();
                veLai(ev.currentTarget);
              }}
            >
              <Icon ve="x" s={14} />
            </button>
          </span>
        ))}
        {F.files.length < 3 ? (
          <label className="btn btn-sm b-o cursor-pointer relative" title={T('fFilesHint')}>
            <Icon ve="clip" s={16} /> {T('fPick')}
            <input
              type="file"
              className="vh"
              data-mqfile=""
              multiple
              accept="image/*,.pdf,.doc,.docx"
              onChange={(ev) => {
                m.themTep([...(ev.target.files || [])]);
                ev.target.value = '';
                A.rerenderView();
              }}
            />
          </label>
        ) : null}
      </div>
    </div>
  );
}
/* Gửi câu này thì trừ vào đâu */
function truVao(truc: boolean) {
  const R = Q.right();
  if (!truc) return R.text ? '' : T('fTrial', { n: Q.freeLeft() });
  if (R.unl)
    return (
      T('fUnl', { goi: A.mentorGoi(R.M.unl), n: R.M.uLeft }) +
      (R.left > 0 && R.M.nextExp ? ' ' + T('fUnlDay', { n: R.left, ngay: A.fmtDate(R.M.nextExp) }) : '')
    );
  return T((A.store.get().mentor || {}).day === Q.today() ? 'fUsed' : 'fFirst', { n: R.left });
}
export function OCauHoi({ m, truc }: { m: MayMentor; truc: boolean }) {
  const F = m.F,
    mo = m.oMo,
    kn = C().skills || [],
    tru = truVao(truc);
  const lam = (f: () => void) => (ev: React.MouseEvent) => {
    f();
    veLai(ev.currentTarget);
  };
  return (
    <div className="stack mq-form">
      {C().askSkill && kn.length ? (
        <div className="field">
          <span className="text-14 font-semibold text-ink2" id="mq-sk-l">
            {T('fSkill')}
          </span>
          <div className="filters mq-sk flex-wrap overflow-visible" role="group" aria-labelledby="mq-sk-l">
            {kn.map((s) => (
              <button
                type="button"
                key={s}
                data-mqsk={s}
                aria-pressed={F.skill === s}
                onClick={lam(() => {
                  F.skill = s;
                  m.loi = '';
                  m.luu();
                })}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      ) : null}
      {truc && !m.sua ? <ChonPhong m={m} /> : null}
      {mo ? (
        <ODangGo m={m} truc={truc} />
      ) : truc ? (
        <div className="mq-qx-l flex">
          <button type="button" className="btn btn-sm b-o" data-mqa="qOpen" onClick={() => m.moO()}>
            <Icon ve="plus" s={15} /> {T('qxLive')}
          </button>
        </div>
      ) : (
        <div className="mq-qx flex items-center gap-3.5 px-4 py-3.5 border border-line rounded-14 bg-soft2 max-560:flex-wrap [&_b]:text-[15.5px]" data-tour-at="mq-qx">
          <span className="w-10 h-10 flex-none rounded-[50%] grid place-items-center bg-acT text-acI" aria-hidden="true">
            <Icon ve="chat" s={20} />
          </span>
          <div>
            <b>{T('qxAsk')}</b>
            <small className="muted">{T('qxHint')}</small>
          </div>
          <button type="button" className="btn b-r" data-mqa="qOpen" onClick={() => m.moO()}>
            <Icon ve="chat" s={18} /> {T('qxBtn')}
          </button>
        </div>
      )}
      {truc && !m.sua ? <DongMic /> : null}
      {m.loi ? (
        <p className="mq-err" role="alert">
          {m.loi}
        </p>
      ) : null}
      {!truc && !mo ? (
        tru ? (
          <p className="muted text-14 flex-1 min-w-50">{tru}</p>
        ) : null
      ) : (
        <>
          {m.sua ? null : <DongY m={m} />}
          <div className="row mq-go gap-3 flex-wrap">
            {tru ? <span className="muted text-14 flex-1 min-w-50">{tru}</span> : <span />}
            {m.sua ? (
              <span className="row" style={{ gap: 8 }}>
                <button className="btn b-o" data-mqa="cancelEdit" onClick={lam(() => m.boSua())}>
                  {T('fCancel')}
                </button>
                <button className="btn b-r" data-mqa="saveEdit" onClick={lam(() => m.luuSua())}>
                  {T('fSave')}
                </button>
              </span>
            ) : truc ? (
              <button className="btn b-r" data-mqa="join" onClick={lam(() => m.xepHang())}>
                <Icon ve="users" s={18} /> {T('fJoin')}
                <span data-mq-jest="">{F.want ? ' · ' + tenPhongChon(F.want) : Q.rooms().filter(Q.roomOpen).length > 1 ? ' · ' + T('fJoinAny') : ''}</span>
              </button>
            ) : (
              <button className="btn b-r" data-mqa="ask" onClick={lam(() => m.nhan())}>
                <Icon ve="chat" s={18} /> {T(Q.right().text ? 'fAsk' : 'bTrial')}
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
