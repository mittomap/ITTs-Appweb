import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { A } from '../nen/app';
import { Be, Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { TheDangNhap } from '../nen/TheChan';
import { dangKy, useChan, useDuLieu, useGiuCho, useNghe, veLai } from '../nen/man';
import { CachDung } from './CachDung';
import { C, dienThoai, HinhMentor, Q, T } from './chung';
import { guiLaiGhiChu } from './ghi-chu';
import { LichSu, type Loc } from './LichSu';
import { MayMentor } from './may';
import { CacPhong, DongTrangThai } from './Phong';
import { TheChinh } from './The';

/* Trang Hỏi Mentor (#/hoi-mentor): xếp hàng gặp Mentor qua Zoom khi có Mentor trực, nhắn câu hỏi khi không có.
   Các trạng thái của học viên: chưa có gói › ghi câu hỏi › đang chờ › đến lượt (đếm ngược) › trong phòng (đồng hồ lượt) › xong.
   Luật hàng chờ, dữ liệu: src/js/mentorq.js. Hộp Hỏi Mentor câu này: src/js/views/mentor.js. Cài đặt: admin › Mentor › Khung giờ & phòng Mentor */

/* Đang tải từ máy chủ: chỉ hiện màn chờ, không hiện phòng mẫu rồi mới đổi sang phòng thật */
function DangTai() {
  const [thu, dat] = useState(false);
  return (
    <section className="card empty mq-load" data-tour-at="mq-status" aria-busy="true">
      <Be mood="think" s={72} />
      {Q.offline() ? (
        <>
          <h2>{T('offT')}</h2>
          <p className="muted" role="status">
            {T('offS')}
          </p>
          <button
            type="button"
            className="btn b-o"
            data-mqa="offTry"
            disabled={thu}
            onClick={() => {
              dat(true);
              Q.thuLai();
              setTimeout(() => dat(false), 3000);
            }}
          >
            {T('zRetry')}
          </button>
        </>
      ) : (
        <p className="muted">{T('loading')}</p>
      )}
    </section>
  );
}
/* Phần gói (quyền lợi của học viên) nằm trong khối đầu trang; khu phòng và hàng chờ là thẻ riêng có tiêu đề */
function DauTrangMentor({ mo }: { mo: boolean }) {
  const M = A.mentor ? A.mentor() : null;
  return (
    <section className="card pad stack mq-head" data-tour-at="mq-status">
      <div className="v-head flex items-center gap-4.5">
        <div className="flex-1 min-w-0">
          <div className="eyebrow flex items-center gap-2 text-ac">
            <i className="w-2 h-2 rounded-full bg-ac flex-none" aria-hidden="true" />
            <span>{T('eyebrow')}</span>
          </div>
          <h2 style={{ fontSize: 24 }}>{T('title')}</h2>
          <p className={'muted' + (mo ? ' mq-gon' : '')}>{C().intro || ''}</p>
          {A.xemVideo ? <Html h={A.xemVideo('hoi-mentor', 'vdMentor')} /> : null}
        </div>
        <HinhMentor className={'w-50 flex-none max-640:w-26' + (mo ? ' max-640:hidden' : '')} />
      </div>
      {A.mentorLimits && M && (M.total || M.unl || M.pend) ? (
        <div className="mq-pk [border-top:1px_solid_var(--line)] pt-2.5 flex flex-wrap items-center gap-y-1.5 gap-x-2.5 text-13" data-tour-at="mq-pk">
          <span className="text-ink2 font-semibold">{T('pkTitle')}</span>
          <Html h={A.mentorLimits()} />
          <button className="ml-auto [background:none] [border:0] px-0 py-0.5 text-ac font-semibold cursor-pointer inline-flex items-center gap-1.5 hover:underline [transition:transform_.1s_ease-out,background-color_.12s,box-shadow_.1s,filter_.12s] active:[transform:scale(.95)]" data-shop="mentor">
            <Icon ve="plus" s={16} />
            {A.muaOn() ? T('pkBuy') : A.uiTx('limBuy')}
          </button>
        </div>
      ) : null}
    </section>
  );
}
function BanMau({ m }: { m: MayMentor }) {
  if (!Q.isDemo() || Q.api()) return null;
  return (
    <section className="card pad mq-demo border-[1.5px] border-dashed border-line2 bg-soft2 flex flex-col gap-2.5">
      <div className="eyebrow">{T('demoTitle')}</div>
      <div className="row" style={{ gap: 10, justifyContent: 'flex-start', flexWrap: 'wrap' }}>
        <div className="seg" role="group" aria-label="Giờ trực">
          {[
            ['', 'demoReal'],
            ['open', 'demoOpen'],
            ['closed', 'demoClosed'],
          ].map(([k, chu]) => (
            <button
              type="button"
              key={k}
              data-mqforce={k}
              aria-pressed={Q.forced() === k}
              onClick={(ev) => {
                Q.setForce(k);
                Q.read();
                veLai(ev.currentTarget);
              }}
            >
              {T(chu)}
            </button>
          ))}
        </div>
        <button
          className="btn btn-sm b-o"
          data-mqa="demoNext"
          onClick={(ev) => {
            m.mauNguoiSau();
            veLai(ev.currentTarget);
          }}
        >
          {T('demoNext')}
        </button>
        <button
          className="btn btn-sm b-o"
          data-mqa="demoReset"
          onClick={(ev) => {
            m.mauLamLai();
            veLai(ev.currentTarget);
          }}
        >
          {T('demoReset')}
        </button>
      </div>
    </section>
  );
}

function HoiMentor() {
  useDuLieu();
  const [m] = useState(() => new MayMentor()),
    [loc, datLoc] = useState<Loc>('all'),
    giuCho = useGiuCho(),
    [moSan] = useState(() => !dienThoai()) /* máy tính bày sẵn các phòng, điện thoại thu lại; giữ nguyên trị để vẽ lại không ép mở, đóng */,
    bao = useRef(''),
    d = Q.read(),
    e = Q.mine(d);
  useChan(e && e.status === 'in' ? T('guardIn') : null);
  useEffect(() => {
    guiLaiGhiChu();
    return m.vao();
  }, []);
  /* Nút trong dòng mic, camera (A.mq.devBox trả chuỗi HTML) */
  useNghe('click', (ev) => {
    const b = (ev.target as Element).closest<HTMLElement>('[data-mqa^="dev"]');
    if (!b) return;
    const k = b.dataset.mqa;
    (k === 'devNoti' ? Q.devNoti() : k === 'devAllow' ? Q.devCheck().then(() => Q.devNoti()) : Q.devCheck()).then(() => A.rerenderView());
  });
  /* Có câu trả lời mới hoặc câu trễ hẹn: thêm một dòng báo kèm nút đưa xuống đúng chỗ; giữ dòng đó tới khi rời trang */
  const cua = d.asks.filter((a) => a.me),
    moi = cua.filter((a) => a.status === 'ans' && !a.seen).length;
  if (moi) bao.current = 'Ans';
  else if (bao.current !== 'Ans') bao.current = cua.some(Q.askLate) ? 'Late' : '';
  useLayoutEffect(() => m.daVe(d));
  const dangTai = Q.loading();
  useEffect(() => {
    if (moi && !dangTai) Q.seenAll();
  }); /* mỗi lần vẽ: câu trả lời thứ hai tới lúc đang mở trang cũng được ghi là đã xem */
  if (dangTai) return <DangTai />;

  const khach = !!(A.auth && A.auth.guest),
    R = Q.right(),
    mo = !!Q.nowSlot(),
    /* Ngoài giờ hoặc chưa có gói: chưa vào phòng được, nên việc làm được ngay (nhắn hỏi, chọn gói) lên trước; các phòng thu vào một dòng bấm mở.
       Còn lại thì phòng Mentor luôn ở trên, câu hỏi cũ luôn ở dưới */
    phongSau = !e && (!mo || !R.ok),
    /* chưa có gói: khối mở đầu (ChuaCoGoi) đã nói đủ, không lặp đầu trang */
    boDau = phongSau && !khach && C().on !== false && !R.ok && !R.pend,
    phong = (
      <div className="mq-rooms" id="mq-rooms" data-tour-at="mq-rooms">
        <CacPhong m={m} />
      </div>
    ),
    khoiPhong = (
      <section className="card pad stack mq-live" key="phong">
        <div className="mq-live-h flex items-center justify-between gap-y-2 gap-x-4 flex-wrap [&_h2]:m-0">
          <h2>{T('liveTitle')}</h2>
          <div className="mq-now flex flex-wrap items-center gap-y-2 gap-x-3 text-14">
            <DongTrangThai />
          </div>
        </div>
        {Q.stale() ? (
          <div className="mq-warn" role="status">
            <Icon ve="clock" s={16} /> <span>{T('netOld')}</span>
          </div>
        ) : null}
        {C().on === false ? null : phongSau && !mo ? (
          <details className="mq-off [&[open]>summary]:mb-2.5" open={moSan}>
            <summary>{T('roomsShow')}</summary>
            {phong}
          </details>
        ) : (
          phong
        )}
      </section>
    ),
    the = <TheChinh m={m} d={d} key="the" />,
    xuongCauHoi = () => {
      if (loc === 'turn') datLoc('ask');
      const s = document.querySelector('[data-tour-at="mq-asks"]');
      if (s)
        scrollTo({
          top: Math.max(0, scrollY + s.getBoundingClientRect().top - 84),
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        });
    };
  return (
    <div className="mq-xanh flex flex-col gap-5 min-w-0">
      {boDau ? null : <DauTrangMentor mo={mo} />}
      {khach ? (
        <>
          <TheDangNhap ly="mentor" />
          <CachDung />
        </>
      ) : (
        <>
          {bao.current ? (
            <div className="card mq-nb flex items-center gap-2.5 px-3.5 py-2.5 [&_b]:flex-1 [&_b]:min-w-0 [&_b]:text-15" role="status">
              <span className="grid place-items-center w-8 h-8 rounded-[50%] bg-acT text-ac flex-none" aria-hidden="true">
                <Icon ve="chat" s={18} />
              </span>
              <b>{T('note' + bao.current)}</b>
              <button type="button" className="btn btn-sm b-o" data-mqa="toAsks" onClick={xuongCauHoi}>
                {T('note' + bao.current + 'Go')}
              </button>
            </div>
          ) : null}
          {A.auth?.trial ? <p className="m-0 rounded-12 bg-soft2 px-4 py-3 text-14 text-ink2">{A.uiTx('tryMqMau', {})}</p> : null}
          {phongSau ? [the, khoiPhong] : [khoiPhong, the]}
          <LichSu m={m} d={d} loc={loc} doiLoc={(k, nut) => giuCho(nut, () => datLoc(k))} />
          <CachDung />
          <BanMau m={m} />
        </>
      )}
    </div>
  );
}
dangKy('mentor', () => ({ title: T('title'), edit: () => '#/khung-gio-mentor', than: <HoiMentor /> }));
