import { useState, type ReactNode } from 'react';
import { A, type NgayHoc, type NhapLoTrinh } from '../nen/app';
import { Be, DauTrang, Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, useDuLieu, useGiuCho, useNghe, veLai } from '../nen/man';
import { HangViec, HoiKetQuaThi, LoViec } from './manh';

/* Lộ trình đến ngày thi: đếm ngày, việc hôm nay, 7 ngày tới, cài đặt. Phần tính (chia việc, kịp hay chưa, gợi ý số phút): A.loTrinh ở src/js/views/plan.js */
const L = A.loTrinh,
  t = A.uiTx;
const muot = (): ScrollBehavior => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
const doiPlan = (o: { mins?: number; wd?: number[] }, nut: Element) => {
  Object.assign(L.P(), o);
  A.store.save();
  veLai(nut);
};
const NutPhut = ({ m }: { m: number }) => (
  <button type="button" className="btn btn-sm b-o" data-pmins={m} onClick={(e) => doiPlan({ mins: m }, e.currentTarget)}>
    {t('plFixMins', { gio: L.gio(m) })}
  </button>
);

/* Kịp hay chưa, và làm gì để kịp */
function TinhHinh({ q }: { q: ReturnType<typeof L.tongQuan> }) {
  const gio = L.gio(L.phut());
  if (q.hoiChang) return null;
  if (q.tight && q.up)
    return (
      <div className="pl-warn">
        <Icon ve="bulb" s={15} />
        <div>
          <span>{t('plTight', { gio, them: L.gio(q.up) })}</span>
          <div className="pl-fix">
            <NutPhut m={q.up} />
          </div>
        </div>
      </div>
    );
  if (q.sesOver || q.thieuGioDe)
    return (
      <div className="pl-warn">
        <Icon ve="bulb" s={15} />
        <div>
          <span>
            {(q.thieuGioDe ? t('plShort', { gio }) : t('plOver', { n: q.quaTai })) +
              ' ' +
              (q.up
                ? t(q.upDu ? 'plOverUp' : 'plOverUpS', { gio: L.gio(q.up) })
                : t(!q.themNgay && !q.nhieuNhat && !q.doiChang ? 'plOverOne' : 'plOverNo'))}
          </span>
          <div className="pl-fix">
            {q.up ? <NutPhut m={q.up} /> : null}
            {q.nhieuNhat ? <NutPhut m={q.nhieuNhat} /> : null}
            {q.themNgay && !q.up ? (
              <button type="button" className="btn btn-sm b-o" data-pwall="" onClick={(e) => doiPlan({ wd: [0, 1, 2, 3, 4, 5, 6] }, e.currentTarget)}>
                {t('plFixDays')}
              </button>
            ) : null}
            {q.doiChang ? (
              <button type="button" className="btn btn-sm b-o" data-stpick={q.ex0}>
                {t('stChange')}
              </button>
            ) : null}
            <button
              type="button"
              className="btn btn-sm b-o"
              data-pdate=""
              onClick={() => {
                const i = document.getElementById('pl-date');
                if (!i) return;
                i.scrollIntoView({ block: 'center', behavior: muot() });
                i.focus({ preventScroll: true });
              }}
            >
              {t('plFixDate')}
            </button>
          </div>
        </div>
      </div>
    );
  return (
    <p className="pl-ok">
      <Icon ve={q.sapMo && A.icon.info ? 'info' : 'check'} s={15} />
      <span>
        {q.sapMo ? t('plSoon') : t(q.tight ? 'plOkTight' : 'plOkAll', { gio, ngay: L.P().wd.length }) + (q.thuaDe ? ' ' + t('plOverTest') : '')}
      </span>
    </p>
  );
}
/* Khóa đã hết hạn, hoặc hết hạn trước ngày thi */
const CanhHan = ({ ve, children }: { ve: ReactNode; children: ReactNode }) => (
  <p className="pl-warn pl-exp">
    <Icon ve="clock" s={15} />
    <span>{children}</span>
    {ve}
  </p>
);

const TheNgay = ({ o }: { o: NgayHoc }) => (
  <li className={'pl-day' + (o.rest ? ' rest' : '')}>
    <div className="pl-dh">
      <b>{L.ngan(o.d)}</b>
      <small>{L.gio(o.phut)}</small>
    </div>
    <ul>
      {o.L.length ? (
        o.L.map((v) => (
          <li key={v.key}>
            <span className={'pl-dot k-' + v.kind} />
            {v.title}
          </li>
        ))
      ) : (
        <li className="muted">Luyện nhanh 5 phút</li>
      )}
    </ul>
  </li>
);
const Tuan = ({ ds }: { ds: NgayHoc[] }) => (
  <ul className="pl-week">
    {ds.map((o) => (
      <TheNgay key={+o.d} o={o} />
    ))}
  </ul>
);

/* Cài đặt: chọn xong phải bấm Lưu mới ghi (22/12/2026: trước đây chạm vào là lưu luôn). dau: chưa có ngày thi */
function CaiDat({ dau }: { dau: boolean }) {
  const ve = useDuLieu(),
    giu = useGiuCho(),
    /* lấy sẵn hạn đã trả lời lúc tư vấn */
    [D, datD] = useState<NhapLoTrinh>(() => {
      const han = dau ? L.hanTuVan() : '';
      return han ? { examDate: han, goi: 1 } : {};
    }),
    p = A.store.get().profile,
    phut = D.mins || L.phut(),
    wd = D.wd || L.P().wd,
    T = A.targetField();
  /* ô ngày, ô mục tiêu chỉ nhận khi rời ô (change), không vẽ lại lúc đang gõ */
  useNghe('change', (e) => {
    const o = e.target as HTMLInputElement,
      f = o.dataset && o.dataset.pf;
    if (!f) return;
    const { goi, ...con } = D;
    datD({ ...con, [f]: o.value });
  });
  const chon = (nut: Element, o: NhapLoTrinh) => giu(nut, () => datD({ ...D, ...o }));
  const doiNgay = (d: number, nut: Element) => {
    if (wd.includes(d) && wd.length < 2) return A.toast('Bạn chọn ít nhất 1 ngày học nhé');
    chon(nut, { wd: wd.includes(d) ? wd.filter((x) => x !== d) : wd.concat(d).sort() });
  };
  const luu = () => {
    const thieu = (chu: string, id: string) => {
      A.toast(t(chu));
      const i = document.getElementById(id);
      if (i) i.focus();
    };
    if (!(D.examDate != null ? D.examDate : (A.examDays() || 0) > 0 ? p.examDate : '')) return thieu('plNoDate', 'pl-date');
    if (!T.set && !D[`target:${T.exam}`]) return thieu('plNoGoal', 'pl-target'); /* không tự gán mục tiêu */
    L.luu(D);
    datD({});
    ve();
    A.toast('Đã cập nhật lộ trình');
    A.rerenderView();
    setTimeout(() => scrollTo({ top: 0 }), 0);
  };
  return (
    <section className="card pad stack" id="pl-set">
      <h2 style={{ fontSize: 18 }}>{dau ? 'Lập lộ trình của bạn' : 'Cài đặt lộ trình'}</h2>
      <div className="form">
        <div className="field">
          <label htmlFor="pl-date">{'Ngày thi' + (A.studyExams().length > 1 && T.exam ? ' ' + T.exam : '')}</label>
          <input
            key={p.examDate || ''}
            id="pl-date"
            type="date"
            data-pf="examDate"
            min={A.today()}
            defaultValue={D.examDate != null ? D.examDate : dau ? '' : p.examDate}
          />
          {D.goi ? <small className="muted">{t('plFromAsk')}</small> : null}
        </div>
        <Html h={A.targetInputs('pl-target', 'data-pf', 'Mục tiêu', D)} />
      </div>
      <div className="field">
        <span className="pl-lb">Thời gian học mỗi ngày</span>
        <div className="seg" role="group" aria-label="Thời gian học mỗi ngày">
          {[...new Set(L.mucPhut().concat(phut))]
            .sort((a, b) => a - b)
            .map((m) => (
              <button key={m} data-dmins={m} aria-pressed={phut === m} onClick={(e) => chon(e.currentTarget, { mins: m })}>
                {L.gio(m)}
              </button>
            ))}
        </div>
      </div>
      <div className="field">
        <span className="pl-lb">Ngày học trong tuần</span>
        <div className="seg pl-wd" role="group" aria-label="Ngày học trong tuần">
          {[1, 2, 3, 4, 5, 6, 0].map((d) => (
            <button key={d} data-dwd={d} aria-pressed={wd.includes(d)} onClick={(e) => doiNgay(d, e.currentTarget)}>
              {L.DOW[d]}
            </button>
          ))}
        </div>
      </div>
      <div>
        <button type="button" className="btn b-r" data-plsave="" disabled={!dau && !Object.keys(D).length} onClick={luu}>
          {t('plSave')}
        </button>
      </div>
    </section>
  );
}

function LoTrinh() {
  useDuLieu();
  const days = A.examDays();
  if (days == null || days <= 0)
    return (
      <>
        {days != null && days < 0 ? (
          <HoiKetQuaThi />
        ) : (
          <DauTrang
            mood="hi"
            ten="Lộ trình đến ngày thi"
            phu={
              days === 0
                ? 'Hôm nay là ngày thi, chúc bạn thi thật tốt! Nếu còn thi tiếp, bạn đặt ngày thi mới nhé.'
                : 'Bạn chọn ngày thi, app sẽ chia sẵn việc cần làm mỗi ngày. Nếu bạn lỡ một hôm, việc hôm đó được dời sang hôm sau.'
            }
          />
        )}
        <CaiDat key="dau" dau />
      </>
    );
  const q = L.tongQuan(),
    n = q.T.filter(L.xong).length,
    xong = n === q.T.length,
    sau = q.ngay.slice(7);
  return (
    <>
      <section className="pl-hero card pad">
        <div className="pl-count big">
          <b>{days}</b>
          <small>{'ngày đến ngày thi' + L.tenThi()}</small>
        </div>
        <div className="pl-sum">
          <div className="eyebrow">{`Thi ngày ${L.dayDu(q.exam)} · Mục tiêu ${q.muc}`}</div>
          <h2>{`Còn ${q.conBai} bài học${q.sapMo ? ` (thêm ${q.sapMo} bài sắp mở)` : ''}${q.conDe ? `, ${q.conDe} đề thi thử` : ''}`}</h2>
          {q.khoaHet ? (
            <CanhHan
              ve={
                <button className="btn btn-sm b-o" data-checkout={q.khoaHet}>
                  {t('plExpBtn')}
                </button>
              }
            >
              {t('plExp', { khoa: A.courseName(A.findCourse(q.khoaHet)) })}
            </CanhHan>
          ) : (
            <>
              {q.hetHan ? (
                <CanhHan
                  ve={
                    <button className="btn btn-sm b-o" data-renew={q.hetHan.cid}>
                      {t('plExpBtn')}
                    </button>
                  }
                >
                  {t('plLack', { ngay: A.fmtDate(q.hetHan.ngay), n: q.hetHan.n })}
                </CanhHan>
              ) : null}
              <TinhHinh q={q} />
            </>
          )}
          {q.nhip ? (
            <p className="pl-miss">
              <Icon ve="bulb" s={14} />
              <span>{`Theo tốc độ học bài của bạn, mỗi bài học mất khoảng ${L.gio(q.nhip.that)} (dự kiến là ${L.gio(q.nhip.du)}).`}</span>
            </p>
          ) : null}
          {q.gioBuoi ? <p className="muted pl-app">{t('plApp', { gio: L.gio(q.gioBuoi) })}</p> : null}
        </div>
        <Be mood={q.sesOver ? 'think' : 'happy'} s={84} />
      </section>
      {q.hoiChang ? (
        <Html h={A.startAsk(q.ex0)} />
      ) : q.ph.length ? (
        <div className="pl-ph">
          {q.ph.map((p, i) => (
            <div key={i} style={{ flex: p.dai }} className={'ph' + i}>
              <i />
              <b>{p.ten}</b>
              <small>{p.ngay}</small>
              <small>{p.note}</small>
            </div>
          ))}
        </div>
      ) : null}
      <section className="card pad stack">
        <div className="row">
          <div>
            <div className="eyebrow">{'Hôm nay · ' + L.ngan(L.parse(A.today()))}</div>
            <h2 style={{ fontSize: 20 }}>{xong ? 'Xong hết việc hôm nay rồi!' : `Việc hôm nay (${n}/${q.T.length})`}</h2>
          </div>
          {xong ? <Be mood="happy" s={48} /> : null}
        </div>
        {q.nghiNay ? (
          <p className="muted">Hôm nay là ngày nghỉ theo lịch của bạn. Bạn làm Luyện nhanh 5 phút để giữ chuỗi ngày học nhé.</p>
        ) : null}
        <HangViec T={q.T} />
        <LoViec />
        {xong && q.truoc && q.truoc.t ? (
          <p className="muted" style={{ fontSize: 14 }}>
            {`Bạn còn thời gian? Làm trước việc của ${L.ngan(q.truoc.d)}: `}
            <a href={q.truoc.t.href}>{q.truoc.t.title}</a>
          </p>
        ) : null}
      </section>
      <section className="stack">
        <div className="sec-h">
          <h2>7 ngày học tới</h2>
        </div>
        {q.ngay.length ? <Tuan ds={q.ngay.slice(0, 7)} /> : <p className="muted">Không còn ngày học nào trước ngày thi.</p>}
      </section>
      {sau.length ? (
        <details className="card pad pl-all">
          <summary>
            <b>{`Xem toàn bộ lộ trình (${q.ngay.length} ngày học)`}</b>
          </summary>
          <Tuan ds={sau} />
        </details>
      ) : null}
      <CaiDat key="sua" dau={false} />
    </>
  );
}

/* Mở thẳng trang khi chưa có khóa còn hạn: nói vì sao, đưa đúng một nút */
function KhoaLoTrinh() {
  useDuLieu();
  const het = A.loaiHV() === 'het',
    W = !het && A.ordSaid ? A.ordSaid() : null;
  return (
    <div className="card empty les-lock">
      <Be mood="think" s={88} />
      <h2>{t('plLockT')}</h2>
      <p className="muted">{t(het ? 'plLockExp' : W ? 'plLockOrd' : 'plLockS')}</p>
      <div className="row" style={{ justifyContent: 'center', gap: 10 }}>
        {het ? (
          <button type="button" className="btn b-r" data-renew={A.myCourse()}>
            {t('plExpBtn')}
          </button>
        ) : W ? (
          <button type="button" className="btn b-r" data-ordwait={W.oid}>
            {t('ordSee')}
          </button>
        ) : (
          <a className="btn b-r" href={A.url.goal ? A.url.goal(A.startExam()) : '#/khoa-hoc'}>
            {t('heroPickBtn')}
          </a>
        )}
      </div>
    </div>
  );
}

dangKy('plan', () => {
  const mo = A.hien('lotrinh');
  return {
    title: 'Lộ trình đến ngày thi',
    crumb: ['#/', 'Trang chủ'],
    edit: () => (mo ? '#/quy-tac-hoc' : '#/chu-giao-dien'),
    than: mo ? <LoTrinh /> : <KhoaLoTrinh />,
  };
});
