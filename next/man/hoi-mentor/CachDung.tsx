import type { IconType } from 'react-icons';
import { FcAlarmClock, FcConferenceCall, FcFaq, FcSurvey, FcVideoCall } from 'react-icons/fc';
import { A } from '../nen/app';
import { Icon } from '../nen/chung';
import { veLai } from '../nen/man';
import { C, Q, T } from './chung';

/* Khối "Hỏi Mentor hoạt động thế nào?" ở cuối trang: năm thẻ theo thứ tự, có mũi tên nối (mẫu Team academic gửi 31/12/2026, docs/10 mục 79).
   Biểu tượng nhiều màu: Flat Color Icons của icons8 (giấy phép MIT) lấy qua react-icons (MIT), chỉ gói đúng năm hình đang dùng.
   Khối hẹp (điện thoại, máy tính bảng, mở menu trái ở màn nhỏ) thì xếp dọc: hình bên trái, chữ bên phải. */
const BUOC: { ve: IconType; so: string; chu: () => string }[] = [
  { ve: FcConferenceCall, so: 'bg-grnT text-grnI', chu: () => T('how1') },
  { ve: FcSurvey, so: 'bg-bluT text-blu', chu: () => T('how2') + (Q.rooms().length > 1 ? ' ' + T('how2b') : '') },
  { ve: FcAlarmClock, so: 'bg-ambT text-amb', chu: () => T('how3', { s: C().callSecs || 30, n: C().maxCalls || 2 }) },
  { ve: FcVideoCall, so: 'bg-redT text-redI', chu: () => T('how4', { n: C().turnMins || 10 }) },
  { ve: FcFaq, so: 'bg-purT text-pur', chu: () => T('how5') },
];

export function CachDung() {
  return (
    <details className="card pad mq-how [container-type:inline-size]" open>
      <summary className="cursor-pointer">
        <b className="text-17">{T('howTitle')}</b>
        {T('howSub') ? <span className="block mt-0.5 text-14 text-mute">{T('howSub')}</span> : null}
      </summary>
      <ol role="list" className="list-none m-0 mt-4 p-0 grid gap-2.5 [@container_(min-width:900px)]:grid-cols-5 [@container_(min-width:900px)]:gap-6">
        {BUOC.map(({ ve: Ve, so, chu }, i) => (
          <li
            key={i}
            className="relative grid grid-cols-[40px_1fr_auto] gap-x-3 gap-y-1 items-center p-3.5 [@container_(min-width:900px)]:items-start rounded-14 border border-line bg-card [@container_(min-width:900px)]:grid-cols-[1fr_auto] [@container_(min-width:900px)]:row-span-3 [@container_(min-width:900px)]:[grid-template-rows:subgrid] [@container_(min-width:900px)]:gap-y-2"
          >
            <span className="row-span-2 self-start [@container_(min-width:900px)]:row-span-1" aria-hidden="true">
              <Ve size={40} className="block" />
            </span>
            <b className="text-15 text-ink [@container_(min-width:900px)]:row-start-2 [@container_(min-width:900px)]:col-span-2">
              {T('how' + (i + 1) + 'T', { n: C().turnMins || 10 })}
            </b>
            <span
              className={'self-start px-2 py-0.5 rounded-full text-12 font-bold [@container_(min-width:900px)]:row-start-1 [@container_(min-width:900px)]:col-start-2 ' + so}
              aria-hidden="true"
            >
              {'0' + (i + 1)}
            </span>
            <p className="m-0 text-14 text-ink2 col-start-2 col-span-2 [@container_(min-width:900px)]:col-start-1">{chu()}</p>
            {i < BUOC.length - 1 ? (
              <span className="hidden absolute top-1/2 -right-6 w-6 [transform:translateY(-50%)] place-items-center text-faint [@container_(min-width:900px)]:grid" aria-hidden="true">
                <Icon ve="next" s={14} />
              </span>
            ) : null}
          </li>
        ))}
      </ol>
      {Q.consent() && !A.auth?.trial ? (
        <p className="muted mx-0 mt-3 mb-0 text-13 flex gap-2.5 items-center flex-wrap">
          {T('cWhen', { d: A.fmtDate(Q.consentGet().at) })}{' '}
          <button
            type="button"
            className="btn btn-sm b-o"
            data-mqa="cOff"
            onClick={(ev) => {
              Q.consentSet(false);
              A.toast(T('cOffDone'), 'ok');
              veLai(ev.currentTarget);
            }}
          >
            {T('cOff')}
          </button>
        </p>
      ) : null}
    </details>
  );
}
