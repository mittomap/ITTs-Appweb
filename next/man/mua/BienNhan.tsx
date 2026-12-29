import type { ReactNode } from 'react';
import { A } from '../nen/app';
import { Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, useDuLieu } from '../nen/man';
import { DongGiam, DongTien, T14, T18 } from './chung';
import type { DonXong } from './kieu';

const BUOC = ['Chọn gói', 'Người mua', 'Thanh toán', 'Hoàn tất'];
const Dong = ({ ten, children }: { ten: string; children: ReactNode }) => (
  <div>
    <span>{ten}</span>
    <b>{children}</b>
  </div>
);

/* Gói mua kèm quà: ngày Mentor, module tự chọn, Mentor theo tháng chưa bắt đầu */
function QuaTang({ o }: { o: DonXong }) {
  const qua = o.lines.find((x) => x.giftMentor),
    mod = A.giftMods(),
    cho = A.mentor!().pend;
  if (!qua && !o.lines.some((x) => x.giftModule || x.mentorMonths)) return null;
  return (
    <div className="mup-ok flex-wrap gap-2.5 justify-between">
      <span>
        <Icon ve="sparkle" s={16} />{' '}
        {[
          qua ? `Quà tặng: ${qua.giftMentor} ngày Mentor định hướng (đã cộng vào số ngày Mentor)` : '',
          mod ? mod + ' module tự chọn, chọn lúc nào cũng được' : '',
          cho ? `Mentor ${cho} tháng chưa bắt đầu, bấm Bắt đầu Mentor khi bạn cần` : '',
        ]
          .filter(Boolean)
          .join('. ') + '.'}
      </span>
      <span className="row" style={{ gap: 8 }}>
        {mod ? (
          <button className="btn btn-sm b-o" data-shop="module">
            Chọn module
          </button>
        ) : null}
        {cho ? (
          <button className="btn btn-sm b-r" data-mentorstart="">
            Bắt đầu Mentor
          </button>
        ) : null}
      </span>
    </div>
  );
}

/* Biên nhận đơn hàng (#/thanh-toan/don-hang/<mã>) */
function BienNhan({ o }: { o: DonXong }) {
  useDuLieu();
  const app = o.lines.find((x) => x.k === 'app'),
    my = A.myCourse(),
    /* mua cả lộ trình: vào đúng chặng đang học, không phải chặng thấp nhất */
    vao = app && app.bundle && (app.cids || []).includes(my) ? my : (app && app.cid) || '',
    han = o.lines
      .filter((x) => x.endAt || x.waitTx)
      .map((x) => {
        /* chờ mở bài: đọc lại từ tài khoản, vì khóa có thể đã mở sau khi mua */
        const e = x.waitTx ? A.account().items.find((i) => i.cid === x.cid) : null;
        return e ? { ...x, endAt: +e.end!, waitTx: e.wait ? A.endTx(e) : '' } : x;
      }),
    ten = (x: (typeof han)[number]) => (x.k === 'app' ? (x.bundle ? x.course : 'Khóa ' + x.course) : x.name);
  return (
    <div className="co-grid grid grid-cols-[minmax(0,1fr)_340px] gap-5 [align-items:start] max-1023:grid-cols-[1fr]">
      <section className="card pad stack co-main gap-5">
        <ol className="er-wsteps co-steps">
          {BUOC.map((t) => (
            <li key={t} className="done">
              <i>
                <Icon ve="check" s={12} />
              </i>
              <span>{t}</span>
            </li>
          ))}
        </ol>
        <div className="row co-done" style={{ justifyContent: 'flex-start', gap: 16, flexWrap: 'nowrap' }}>
          <Html h={A.cam('win', 80)} />
          <div>
            <h2 style={{ fontSize: 22 }}>{o.total > 0 ? 'Thanh toán thành công' : 'Đã xác nhận đơn 0đ'}</h2>
            <p className="muted" style={T14}>
              {han.length
                ? han.map((x, i) => (
                    <span key={i} style={{ display: 'contents' }}>
                      {(i ? ' · ' : '') + ten(x) + (x.waitTx ? ': hạn ' : ' dùng đến ')}
                      <b>{x.waitTx || A.fmtDate(x.endAt!)}</b>
                    </span>
                  ))
                : 'Gói đã được thêm vào tài khoản của bạn.'}
            </p>
          </div>
        </div>
        <QuaTang o={o} />
        <div className="er-kv">
          <Dong ten="Mã đơn">{o.id}</Dong>
          <Dong ten="Ngày mua">{A.fmtDate(o.at)}</Dong>
          <Dong ten="Người mua">{o.buyer.name}</Dong>
          {o.buyer.email ? <Dong ten="Email">{o.buyer.email}</Dong> : null}
          <Dong ten="Đã thanh toán">{A.money(o.total)}</Dong>
          <Dong ten="Phương thức">{A.mua.tenCachTra(o.pay)}</Dong>
          {o.promo ? <Dong ten="Mã giới thiệu">{o.promo}</Dong> : null}
        </div>
        <div className="row er-nav [border-top:1px_solid_var(--line)] pt-4" style={{ justifyContent: 'flex-start', gap: 10 }}>
          {app ? (
            <a className="btn b-r" href={A.url.course(vao)}>
              {'Vào ' + (app.bundle ? A.courseName(A.findCourse(vao)) : app.course)}
            </a>
          ) : (
            <a className="btn b-r" href="#/">
              Về trang chủ
            </a>
          )}
          <a className="btn b-o" href={A.url.profile()}>
            Xem lịch sử mua
          </a>
          {A.coHopDong(o.id) && (
            <button type="button" className="btn b-o" data-hopdong={o.id}>
              {A.uiTx('hdBtn')}
            </button>
          )}
        </div>
      </section>
      <aside className="card pad stack co-sum sticky top-[var(--dinh,84px)] gap-3.5 max-1023:static">
        <h2 style={T18}>Chi tiết</h2>
        <div className="flex flex-col gap-2.5">
          {o.lines.map((x, i) => (
            <DongTien key={i} ten={x.name} phu={x.sub} x={{ ...x, full: 0 }} />
          ))}
        </div>
        <div className="co-tot flex flex-col gap-1.5 [border-top:1px_solid_var(--line)] pt-3 text-14">
          <DongGiam O={o} ma={o.promo} />
          <div className="co-sumrow">
            <span>Đã thanh toán</span>
            <b>{A.money(o.total)}</b>
          </div>
        </div>
      </aside>
    </div>
  );
}
dangKy('order', (id) => {
  const o = (A.store.get().orders || []).find((x) => x.id === id);
  return o
    ? {
        title: 'Đơn ' + o.id,
        edit: () => '#/thanh-toan',
        crumb: [A.url.profile(), 'Hồ sơ'],
        than: <BienNhan o={o} />,
      }
    : null;
});
