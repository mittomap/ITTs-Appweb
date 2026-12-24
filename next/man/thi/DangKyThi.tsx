import { useEffect } from 'react';
import { A, type DangKy } from '../nen/app';
import { Be, DauTrang, Icon, MoDau } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, useDuLieu } from '../nen/man';
import { LoiNhan, NhanTT, TenDangKy, TienTrinh, X } from './chung';

/* Trang danh sách đăng ký thi (docs/luong/dang-ky-thi.md) */
const The = ({ r }: { r: DangKy }) => (
  <a className="card pad er-card" href={A.url.examReg(r.id)}>
    <div className="row">
      <div>
        <TenDangKy r={r} />
      </div>
      <NhanTT r={r} />
    </div>
    <TienTrinh r={r} />
    <LoiNhan r={r} />
  </a>
);
const Nhom = ({ ten, L }: { ten: string; L: DangKy[] }) =>
  L.length ? (
    <section className="stack">
      <div className="sec-h">
        <h2>{ten}</h2>
      </div>
      {L.map((r) => (
        <The key={r.id} r={r} />
      ))}
    </section>
  ) : null;
function DangKyThi() {
  useDuLieu();
  useEffect(() => A.thi.pull(15000), []);
  const T = A.thi,
    L = A.examRegs.all().slice().reverse(),
    xong = L.filter((r) => ['scored', 'cancelled'].includes(r.status)),
    dang = L.filter((r) => !xong.includes(r)),
    nhap = T.draftOf(T.DK0),
    ten =
      'Đăng ký thi ' +
      T.exams()
        .map((x) => x.exam)
        .join(', '),
    nut = (
      <a className="btn b-r" href={A.url.examRegNew()}>
        {nhap && nhap.F.exam ? X('erGoOn', { ky: nhap.F.exam }) : X('erNew')}
      </a>
    );
  return (
    <>
      {L.length ? <DauTrang cls="er-hero" ten={ten} phu={X('erSub')} ben={nut} /> : <MoDau mood="hi" ten={ten} phu={X('erSub')} nut={nut} />}
      <Html h={A.examRegReminder()} />
      <Nhom ten="Đăng ký của bạn" L={dang} />
      <Nhom ten="Đã xong hoặc đã hủy" L={xong} />
      {L.length ? null : (
        <ol className="hz-next er-3">
          {['erS1', 'erS2', 'erS3'].map((k, i) => (
            <li key={k} className="card hz-n">
              <span className="er-no">{i + 1}</span>
              <b>{X(k)}</b>
            </li>
          ))}
        </ol>
      )}
      <p className="er-priv">
        <Icon ve="lock" s={13} />
        {' ' + X(T.thu() ? 'erPrivTry' : T.mau() ? 'erPrivDemo' : 'erPriv')}
      </p>
    </>
  );
}
/* Chỉ học (hay đang chọn) TOEIC mà mở thẳng địa chỉ này: nói rõ trung tâm nhận kỳ thi nào */
const KhongNhan = () => (
  <div className="card empty les-lock">
    <Be mood="think" s={88} />
    <h2>{X('erNoT')}</h2>
    <p className="muted">{X('erNoS')}</p>
    <div className="row" style={{ justifyContent: 'center', gap: 10 }}>
      <a className="btn b-r" href="#/">
        {X('nfUp', { trang: 'Trang chủ' })}
      </a>
      <a className="btn b-o" href={A.url.examRegNew()}>
        {X('erNoGo')}
      </a>
    </div>
  </div>
);
dangKy('examReg', () =>
  A.examRegFor()
    ? { title: 'Đăng ký thi', edit: () => '#/don-dang-ky-thi', than: <DangKyThi /> }
    : { title: 'Đăng ký thi', edit: () => '#/chu-giao-dien', than: <KhongNhan /> },
);
