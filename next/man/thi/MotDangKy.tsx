import { useEffect } from 'react';
import { A, type DangKy, type TraLoi } from '../nen/app';
import { Be, Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, di, useDuLieu } from '../nen/man';
import { Dong, LoiNhan, NhanTT, TenDangKy, TienTrinh, X } from './chung';

/* Trang một đăng ký thi: tiến trình, lịch trung tâm tìm được, thông tin đã gửi */
const hoi = (title: string, tx: string, ok: string) => A.dialog({ title, html: `<p class="muted">${tx}</p>`, ok, cancel: 'Giữ lại', cls: 'dlg-sm' });

function MotDangKy({ id }: { id: string }) {
  useDuLieu();
  const ve = () => A.rerenderView(),
    T = A.thi,
    r = A.examRegs.find(id);
  useEffect(() => T.pull(15000), [T]);
  if (!r)
    return (
      <div className="card empty">
        <Be mood="sad" s={80} />
        <h2>Không tìm thấy đăng ký này</h2>
        <a className="btn b-r" href={A.url.examRegs()}>
          Về danh sách
        </a>
      </div>
    );
  const n = r.date ? T.days(r.date) : null,
    mo = T.OPEN.includes(r.status),
    choChot = r.status === 'agree' && !r.ok,
    dong = ['cancelled', 'scored'].includes(r.status),
    ho = A.store.get().profile;
  const nay =
    !r.srv && !T.thu() && mo
      ? X('erDLocal')
      : r.status === 'registered' && n != null && n < 0
        ? X('erDPast')
        : T.qua(r)
          ? X('erDLate')
          : r.status === 'agree' && r.ok
            ? X('erDOk')
            : X(T.ST[r.status].desc, { sdt: (r.info || {}).phone || '' });

  /* Máy chủ giữ bản chính: gửi xong thì lưu bản máy chủ trả về */
  const loi = (z: TraLoi) => {
    if (z.o) T.keep(z.o);
    A.toast(X(z.error === 'st' ? 'erLateEdit' : z.error === 'new' ? 'erOkNew' : 'erNet'), { type: 'warn' });
    ve();
  };
  const gui = (act: string, p: Record<string, unknown>, nut: Element) =>
    A.busyBtn(
      T.send(act, { id, ...p }).then((z) => {
        if (!z.ok || !z.o) return loi(z);
        T.keep(z.o);
        ve();
      }),
      nut,
    );
  const tren = (doi: Partial<DangKy>, s: string, at: number, note: string) => {
    A.examRegs.put({ ...r, ...doi, hist: (r.hist || []).concat({ s, at, note }) });
    ve();
  }; /* đăng ký chỉ nằm trên máy (dùng thử) */
  const chot = (nut: Element) => {
    const at = Date.now();
    if (r.srv) gui('ok', { upd: r.upd }, nut);
    else tren({ ok: at, upd: at }, 'agree', at, 'Học viên đồng ý lịch thi');
  };
  const huy = async (nut: Element) => {
    if (!(await hoi('Hủy đăng ký thi này?', 'Trung tâm sẽ ngừng tìm lịch cho bạn.', 'Hủy đăng ký'))) return;
    if (r.srv) gui('cancel', {}, nut);
    else tren({ status: 'cancelled' }, 'cancelled', Date.now(), 'Học viên hủy');
  };
  const xoa = async (nut: Element) => {
    if (!(await hoi('Xóa hẳn đăng ký này?', 'Mọi thông tin bạn đã gửi trong đăng ký này sẽ bị xóa ở trung tâm và không lấy lại được.', 'Xóa hẳn')))
      return;
    const ve0 = () => {
      A.toast(X('erDelOk'), 'ok');
      A.examRegs.saveAll(A.examRegs.all().filter((x) => x.id !== id));
      if (A.loc.hash === A.url.examReg(id)) di(A.url.examRegs());
      else ve(); /* đã sang trang khác trong lúc chờ thì không kéo về */
    };
    if (!r.srv) return ve0();
    A.busyBtn(
      T.send('del', { id }).then((z) => (z.ok || z.error === 'id' ? ve0() : loi(z))),
      nut,
    );
  };
  const theoNgay = () => {
    A.setExamDate(r.exam, r.date || '');
    const dang = A.targetField().exam;
    A.toast(r.exam === dang ? 'Lộ trình đã được tính theo ngày thi này' : A.uiTx('erNgayKhac', { kythi: r.exam, dang }));
    ve();
  };
  const hist = (r.hist || []).slice().reverse();
  return (
    <>
      <section className="card pad stack">
        <div className="row">
          <div>
            <TenDangKy r={r} />
          </div>
          <NhanTT r={r} />
        </div>
        <TienTrinh r={r} />
        <p className="m-0 text-15">{nay}</p>
        <LoiNhan r={r} />
        {['agree', 'registered', 'scored'].includes(r.status) && (r.date || r.place) ? (
          <div className="er-kv">
            <Dong k="Ngày thi" v={r.date ? T.dmy(r.date) + (n! >= 0 ? ` · còn ${n} ngày` : '') : ''} />
            <Dong k="Giờ, phòng thi" v={r.time} />
            <Dong k="Nơi thi" v={r.place} />
            <Dong k="Lệ phí thi" v={r.fee} />
            <Dong k="Số báo danh" v={r.sbd} />
            <Dong k="Điểm thi" v={r.score} />
          </div>
        ) : null}
        <div className="row" style={{ justifyContent: 'flex-start', gap: 8 }}>
          {choChot ? (
            <button className="btn b-r" data-er="ok" onClick={(e) => chot(e.currentTarget)}>
              {X('erOkBtn')}
            </button>
          ) : null}
          {mo ? (
            <a className={'btn ' + (r.status === 'fix' ? 'b-r' : 'b-o')} href={A.url.examRegEdit(r.id)}>
              {choChot ? X('erOkNo') : 'Sửa thông tin'}
            </a>
          ) : null}
          {A.zaloNum() && !dong ? (
            <button className="btn b-o" data-er="zalo" onClick={() => T.zalo(r)}>
              <Icon ve="zalo" s={18} />
              {' ' + X('erZalo')}
            </button>
          ) : null}
          {r.status === 'registered' && r.date && n! >= 0 && A.examDateOf(r.exam) !== r.date ? (
            <button className="btn b-o" data-er="setdate" onClick={theoNgay}>
              {'Dùng ngày này cho lộ trình' + (r.exam === A.targetField().exam ? '' : ' ' + r.exam)}
            </button>
          ) : null}
          {mo ? (
            <button className="btn b-link" data-er="cancel" onClick={(e) => huy(e.currentTarget)}>
              Hủy đăng ký
            </button>
          ) : null}
          {dong ? (
            <button className="btn b-o" data-er="del" onClick={(e) => xoa(e.currentTarget)}>
              Xóa hẳn
            </button>
          ) : null}
        </div>
      </section>
      <section className="card pad stack">
        <h2 style={{ fontSize: 18 }}>Thông tin bạn đã gửi</h2>
        <div className="er-kv">
          <Html h={A.regWantRows(r) + A.regInfoRows(r.info || {}, r.exam)} />
        </div>
      </section>
      {hist.length ? (
        <section className="card pad stack">
          <h2 style={{ fontSize: 18 }}>Lịch sử cập nhật</h2>
          <div className="hist flex flex-col [&_a]:text-inherit [&_a]:no-underline can-hover:[&_a:hover]:text-acI">
            {hist.map((h, i) => (
              <div key={hist.length - i}>
                <span>
                  {T.ST[h.s] ? T.ST[h.s].name : h.s}
                  {h.note ? (
                    <>
                      <br />
                      <small className="muted">{h.note}</small>
                    </>
                  ) : null}
                </span>
                <span className="muted">
                  {new Date(h.at).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' })}
                </span>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
dangKy('examRegDetail', (id = '') => ({
  title: 'Đăng ký thi',
  edit: () => '#/ho-so-thi/' + encodeURIComponent(id),
  crumb: [A.url.examRegs(), 'Đăng ký thi'],
  than: <MotDangKy id={id} />,
}));
