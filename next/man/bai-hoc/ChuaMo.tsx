import type { ReactNode } from 'react';
import { A, chu, type Bai, type KhoaHoc } from '../nen/app';
import { Be, Icon } from '../nen/chung';
import { dangKy, type Mo } from '../nen/man';

/* Buổi chưa học được: chưa mua, gói hết hạn, đang chờ xác nhận chuyển khoản, bản dùng thử mở tới đây, hoặc bài đang soạn. Nói vì sao và đưa tới chỗ gỡ */
const The = ({ mood = 'think', ten, phu, wrap, children }: { mood?: string; ten: string; phu: string; wrap?: boolean; children: ReactNode }) => (
  <div className="card empty les-lock">
    <Be mood={mood} s={88} />
    <h2>{ten}</h2>
    <p className="muted">{phu}</p>
    <div className="row" style={{ justifyContent: 'center', gap: 10, flexWrap: wrap ? 'wrap' : undefined }}>
      {children}
    </div>
  </div>
);
const VeChang = ({ khoa, cls = 'b-o' }: { khoa: string; cls?: string }) => (
  <a className={'btn ' + cls} href={'#/khoa-hoc/' + khoa}>
    Về trang chặng
  </a>
);
const DungThu = () => (
  <The
    ten={chu('tryLockT', 'Bản dùng thử mở tới đây')}
    phu={chu('tryLockS', 'Các bài sau mở khi bạn mua lộ trình. Bạn thoát dùng thử để tìm lộ trình hợp với mình.')}
    wrap
  >
    {A.goalState?.on() ? (
      <button type="button" className="btn b-r gx-solid" data-tryend="#/tu-van">
        {chu('tryLockFind', 'Tư vấn lộ trình')}
      </button>
    ) : null}
    <button type="button" className="btn b-o" data-tryend="#/khoa-hoc">
      {chu('tryLockFee', 'Xem học phí')}
    </button>
  </The>
);
function ChoXacNhan({ khoa, don }: { khoa: string; don: string }) {
  return (
    <The mood="happy" ten={A.uiTx('ordLockT')} phu={A.uiTx('ordLockP')}>
      <button type="button" className="btn b-r" data-ordwait={don}>
        {A.uiTx('ordSee')}
      </button>
      <VeChang khoa={khoa} />
    </The>
  );
}
function ChuaMua({ khoa, c, ten }: { khoa: string; c?: KhoaHoc; ten: string }) {
  const het = A.courseAccess(khoa) === 'exp',
    goi = het ? A.account().items.find((x) => x.cid === khoa) : undefined,
    khac =
      !het &&
      A.account().items.some(
        (x) => x.left > 0 && (A.findCourse(x.cid || '') || { exam: '' }).exam === (c ? c.exam : ''),
      ) /* đang học một chặng khác cùng kỳ thi */,
    luat = (k: string) =>
      String(A.rule(k) || '')
        .replace(/\{khoa\}/g, ten)
        .replace(/\{kythi\}/g, c ? c.exam : '')
        .replace(/\{ngay\}/g, goi && goi.end ? A.fmtDate(goi.end) : '')
        .replace(/\{n\}/g, String(Math.max(0, A.rule('trialSes') as number)));
  return (
    <The ten={luat(het ? 'lockExpTitle' : khac ? 'lockPartTitle' : 'lockNoneTitle')} phu={luat(het ? 'lockExpText' : khac ? 'lockPartText' : 'lockNoneText')}>
      {het ? (
        <button className="btn b-r" data-checkout={khoa}>
          <Icon ve="cart" s={18} />
          {' ' + luat('lockExpBtn')}
        </button>
      ) : (
        <a className="btn b-r" href={A.url.goal(c && c.exam)}>
          {luat('lockNoneBtn')}
        </a>
      )}
      <VeChang khoa={khoa} />
    </The>
  );
}
export function baiKhoa(khoa: string, S: Bai): Mo {
  const c = A.findCourse(khoa),
    ten = A.courseName(c) || 'khóa học',
    thu = !!A.auth?.trial,
    don = !thu && A.ordFor ? A.ordFor(c ? c.exam : '') : null;
  return {
    title: 'Bài ' + S.no + ' · ' + S.title,
    crumb: ['#/khoa-hoc/' + khoa, ten],
    ...(thu || don ? {} : { edit: () => '#/quy-tac-hoc' }),
    than: thu ? <DungThu /> : don ? <ChoXacNhan khoa={khoa} don={don.oid} /> : <ChuaMua khoa={khoa} c={c} ten={ten} />,
  };
}
/* Mở thẳng link một buổi đang soạn: nói rõ là sắp mở, đưa về khóa học */
function SapMo({ khoa, no, chuDe }: { khoa: string; no: string; chuDe: string }) {
  const thu = A.courseAccess(khoa) !== 'on' ? A.sessionsOf(khoa).find((x) => A.sessionOpen(khoa, x.id)) : undefined;
  /* Tốc độ khác của cùng chặng đã mở đủ bài: lối đi tiếp trong lúc chờ */
  const goc = A.gocChang(A.findCourse(khoa)!);
  const khac = A.tocDoCua(goc, khoa).find((x) => x.c && x.c.id !== khoa && A.courseAccess(x.c.id) === 'on' && A.sessionsOf(x.c.id).length > 0 && !A.upcomingOf(x.c.id).length);
  const tx = khac && { tocdo: khac.ten, n: A.sessionsOf(khac.c!.id).length };
  return (
    <The ten={A.uiTx('sesSoonT', { n: no })} phu={khac ? chuDe + (/[.?!…]$/.test(chuDe) ? ' ' : '. ') + A.uiTx('sesSoonAlt', tx!) : chuDe} wrap>
      {thu ? (
        <a className="btn b-r" href={`#/khoa-hoc/${khoa}/buoi-${thu.no}`}>
          {A.uiTx('sesSoonTry', { n: thu.no })}
        </a>
      ) : null}
      {khac ? (
        <a className="btn b-r" href={'#/khoa-hoc/' + khac.c!.id}>
          {A.uiTx('sesSoonAltGo', tx!)}
        </a>
      ) : null}
      <a className={'btn ' + (thu || khac ? 'b-o' : 'b-r')} href={'#/khoa-hoc/' + khoa}>
        {A.uiTx('sesSoonGo')}
      </a>
    </The>
  );
}
dangKy('lessonSoon', (khoa, no) => {
  const chuDe = (A.upcomingOf(khoa!).find((x) => String(x.no) === no) || { title: '' }).title || '';
  return {
    title: 'Bài ' + no + ' · ' + chuDe,
    crumb: ['#/khoa-hoc/' + khoa, A.courseName(A.findCourse(khoa!))],
    than: <SapMo khoa={khoa!} no={no!} chuDe={chuDe} />,
  };
});
