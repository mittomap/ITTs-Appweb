import type { ReactNode } from 'react';
import { A } from '../nen/app';
import { Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { veLai } from '../nen/man';
import { G, KhuyenChonGoi, TheTocDo, coTheTocDo } from '../tu-van/chung';
import { MayTuVan } from '../tu-van/may';
import { HocPhiThang, K, NutZalo, U, type TrangThai } from './chung';
import { chonTocDo, traLoi, type DiToi } from './HoiLoTrinh';

/* Kết quả tư vấn của khách: số tuần, các chặng, học phí với thanh trượt số tháng; Học thử Bài 1 là nút chính, Zalo kèm tóm tắt.
   Một nguồn số: số tuần ở đúng số giờ khách đang chọn (R.ownW), lớp có giáo viên giữ R.weeks; chặng chia theo cùng số tuần, số tháng gợi ý, câu dưới thanh tháng cũng từ đây */
const NutTaoTaiKhoan = ({ cls, children }: { cls: string; children: ReactNode }) => (
  <button type="button" className={cls} data-login="save" data-login-tab="signup">
    {children}
  </button>
);
export function KetQuaKhach({ X, toi }: { X: TrangThai; toi: DiToi }) {
  const R = K().tinh(X),
    zalo = A.zaloNo(),
    hoi = zalo ? <NutZalo chu={U('gfWhyZalo', 'Hỏi tư vấn viên qua Zalo')} /> : null;
  if (!R.ok)
    return (
      <div className="gx-res">
        <div className="gx-card">
          <h2 className="gx-h">{U('gfErrT', 'Chưa tính được lộ trình')}</h2>
          <p className="muted">{U('gfErr', 'App chưa có chặng học cho mức này. Bạn chọn lại hoặc hỏi tư vấn viên nhé.')}</p>
          {hoi}
        </div>
      </div>
    );
  if (!R.courses.length)
    return (
      <div className="gx-res">
        <div className="gx-card">
          <h2 className="gx-h">{U('gfHaveT', 'Bạn đã đạt mức này')}</h2>
          <p className="muted">{U('gfHave', 'Trình độ của bạn đã bằng mức này. Bạn chọn mục tiêu cao hơn nhé.')}</p>
          <button type="button" className="btn b-o" data-gxstep="goal" onClick={(e) => toi('goal', e.currentTarget)}>
            {U('gxPickGoal', 'Chọn mục tiêu khác')}
          </button>{' '}
          {hoi}
        </div>
      </div>
    );
  const RW = R.cls ? R.weeks : R.ownW || R.weeks,
    ids = [...new Set(R.courses.map((c) => c.id))],
    lop = R.cls ? Math.ceil(R.courses[0].sessions / R.perWeek) : 0,
    SP = R.cls
      ? [{ id: R.cls.cid, weeks: lop }].concat(R.weeks > lop ? [{ id: 'mock', weeks: R.weeks - lop }] : [])
      : A.goalSplit(Object.assign({}, R, { weeks: RW })),
    tuan = (id: string) => (SP.find((x) => x.id === id) || { weeks: 0 }).weeks;
  const SAY = A.goalSay(R, G()),
    HE = A.goalHead(R, G(), A.goalSoon(R)),
    treHan = HE.fit === 'late',
    MK = new MayTuVan(),
    KN = A.goalState!.khuyen(Object.assign({}, X.S, { exam: X.ex, goal: X.goal, plan: null })) /* số tháng chọn ở thẻ Học phí, câu dưới thanh tháng nói riêng */,
    I0 = A.COURSE_INFO[R.courses[0].id] || {},
    bacNay = X.LD.findIndex((l) => l[0] === X.now),
    bacDau = X.LD.findIndex((l) => l[0] === String(I0.from || '')),
    coNhanh = R.courses.some((c) => (A.findCourse(c.id) || {}).altOf),
    coThe = coTheTocDo(R);
  const ghi = [
    !coNhanh && bacNay >= 0 && bacDau > bacNay
      ? U('gfBelow', 'Chặng đầu tiên dành cho người ở mức {muc} nên vài bài đầu có thể hơi khó. Bạn học thử Bài 1 trước nhé.', { muc: X.LD[bacDau][1] })
      : '',
    !R.cls &&
    !HE.open &&
    R.courses.some((c) => {
      const k = A.findCourse(c.id);
      return !k || !A.courseHasLessons(k);
    })
      ? U('gfSoon', 'Lộ trình này có chặng đang soạn bài và sẽ mở dần.')
      : '',
    !R.cls && X.S.nowMode === 'test' && X.S.tested
      ? U('gfTestHint', 'Bài này chưa kiểm tra Nghe, Nói, Viết. Bạn nên học thử Bài 1 để xem có vừa sức không.')
      : '',
  ].filter(Boolean);
  const L1 = K().baiDau(ids),
    gm = R.cls ? 0 : +(R.sugMonths || (R.plan || {}).months || (R.plan || {}).mo || 0),
    GIO = K()
      .gio()
      .map((x) => +x[0]);
  if (!GIO.includes(+R.hpd)) GIO.push(+R.hpd);
  GIO.sort((a, b) => a - b);
  return (
    <div className="gx-res">
      <div className="gx-resg">
        <div className="gx-resl">
          <div className="gx-card gx-route">
            <div className="gx-eb">{U('gfResT', 'Lộ trình {kythi} {dau} của bạn', { kythi: R.exam, dau: R.goal })}</div>
            {KN ? (
              <KhuyenChonGoi
                K={KN}
                doi={(d, nut) => {
                  const p = d.plan ? +d.plan.slice(3) : 0;
                  if (p) K().thang.dat(R.exam, p, gm, String(A.moNeedOf(R).sig || '')); /* số tháng ở màn khách nằm ở thẻ Học phí */
                  MK.doiTheo(p ? Object.assign({}, d, { plan: null }) : d);
                  if (d.weeks) MK.S.gf = Object.assign({}, MK.S.gf, { when: 1, wd: 0 });
                  A.tuVan!.luu(MK.S);
                  veLai(nut);
                }}
                hoanTac={
                  MK.S.undo
                    ? (nut) => {
                        MK.hoanTac();
                        A.tuVan!.luu(MK.S);
                        veLai(nut);
                      }
                    : null
                }
              />
            ) : null}
            <p className="gl-sub">{HE.sub}</p>
            <p className="gl-why">{HE.big}</p>
            {HE.open && KN && KN.s !== HE.open ? <p className="gl-hint gl-open">{HE.open}</p> : null}
            {R.cls ? (
              <p className="gl-fix">
                <Icon ve="book" s={18} />
                <span>{SAY.hours}</span>
              </p>
            ) : null}
            {coThe ? (
              <TheTocDo
                S={X.S}
                R={R}
                gan="data-gf"
                chon={(id, nut) => chonTocDo(X, id, nut)}
                dat={(id, nut) => {
                  A.goalState!.paceSet(A.goalState!.get(), id);
                  veLai(nut);
                }}
              />
            ) : null}
            {/* lớp học theo lịch cố định, đổi giờ học không đổi số tuần */}
            {R.cls && HE.fit !== 'low' ? null : (
              <div className="gx-hpd">
                <span>{U('gfHpdQ', 'Mỗi ngày bạn học được bao lâu?')}</span>
                <div className="sh-seg" role="radiogroup">
                  {GIO.map((h) => (
                    <button key={h} type="button" role="radio" data-gf="hpd" data-gv={h} aria-checked={+R.hpd === h} onClick={(e) => traLoi('hpd', String(h), e.currentTarget)}>
                      {A.goalHpdTx(h)}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <ol className="gx-legs">
              {ids.map((id, i) => (
                <li key={id}>
                  <i>{i + 1}</i>
                  <b>
                    {U('gfLeg', 'Chặng {ten}', { ten: K().chang(id) })}
                    <Html h={A.curBtn(id)} />
                  </b>
                  {tuan(id) ? <span>{U('gfLegW', 'khoảng {tuan}', { tuan: A.lauTx(tuan(id), 'con') })}</span> : null}
                </li>
              ))}
              {tuan('mock') ? (
                <li>
                  <i>
                    <Icon ve="timer" s={13} />
                  </i>
                  <b>{U('gfMockLeg', 'Luyện đề trước khi thi')}</b>
                  <span>{U('gfLegW', 'khoảng {tuan}', { tuan: A.lauTx(tuan('mock'), 'con') })}</span>
                </li>
              ) : null}
            </ol>
            {ghi.map((n) => (
              <p key={n} className="gx-note">
                {n}
              </p>
            ))}
          </div>
          <div className="gx-after">
            <a className="gx-tile" href="#/hoc-thu">
              <span className="gx-tile-ic">
                <Icon ve="play" s={20} />
              </span>
              <span>
                <b>{U('gxAfterTry', 'Thử thêm đề luyện và thi thử')}</b>
                <small>{U('gxAfterTryS', 'Vẫn chưa cần tài khoản')}</small>
              </span>
              <Icon ve="next" s={16} />
            </a>
            <NutTaoTaiKhoan cls="gx-tile">
              <span className="gx-tile-ic">
                <Icon ve="user" s={20} />
              </span>
              <span>
                <b>{U('gfSaveLink', 'Tạo tài khoản miễn phí')}</b>
                <small>{U('gfSaveHint', 'Lộ trình và phần đã học thử được giữ lại')}</small>
              </span>
              <Icon ve="next" s={16} />
            </NutTaoTaiKhoan>
          </div>
        </div>
        <div className="gx-card gx-buyc">
          {R.cls ? (
            zalo ? (
              <NutZalo cls="btn b-r gx-cta gx-solid" chu={U('gfClsBtn', 'Hỏi lịch lớp qua Zalo')} />
            ) : null
          ) : L1 && !L1.done ? (
            <a className="btn b-r gx-cta gx-solid" href={A.url.lesson(L1.s.id)}>
              {U('gxTrial', 'Học thử Bài 1 chặng {ten}', { ten: A.stageRange(L1.c) || K().chang(L1.c.id) }) + ' '}
              <Icon ve="next" s={16} />
            </a>
          ) : (
            <>
              <NutTaoTaiKhoan cls="btn b-r gx-cta gx-solid">{U('gfSave', 'Tạo tài khoản để lưu lộ trình')}</NutTaoTaiKhoan>
              <p className="gx-sm">
                {/* chưa có bài để học thử thì không nói đã học */}
                {L1 ? (
                  <>
                    <span className="tag t-grn">
                      <Icon ve="check" s={13} />
                      {' ' + U('gfTried', 'Bạn đã học thử Bài 1')}
                    </span>{' '}
                  </>
                ) : null}
                <a href="#/hoc-thu">{U('gfTryMore', 'Thử thêm đề luyện và module')}</a>
              </p>
            </>
          )}
          {R.cls ? (
            <div className="gx-cls">
              <b>{[U('gfClsT', 'Lớp cấp tốc'), X.ex, R.goal].join(' ')}</b>
              <p className="muted">
                {R.cls.fee
                  ? U('gfFeeCls1', 'Học phí lớp {gia}. Tư vấn viên sẽ báo lịch học.', { gia: A.money(R.cls.fee) })
                  : U('gfFeeCls', 'Tư vấn viên sẽ báo riêng học phí và lịch lớp.')}
              </p>
            </div>
          ) : (
            <>
              <div className="gx-sep" />
              <HocPhiThang ex={R.exam} gm={gm} N={gm ? A.moNeedOf(R) : null} nhan={U('gxFeeT', 'Học phí')} R={K().tinhCaThem(X)} />
              <p className="gx-sm">{U('gxFeeNote', 'Chưa gồm lệ phí thi.')}</p>
              {zalo ? (
                <NutZalo
                  cls="btn b-link"
                  chu={treHan ? U('gfLateZalo', 'Nhờ tư vấn viên tìm cách kịp ngày thi') : U('gxZalo', 'Hỏi thêm tư vấn viên qua Zalo')}
                />
              ) : null}
            </>
          )}
        </div>
      </div>
      {R.cls ? null : <Html h={A.tutorCard(R.exam, R.goal)} />}
      <p className="gx-links">
        <button
          type="button"
          className="btn b-link"
          data-gfreset=""
          onClick={(e) => {
            K().lamLai();
            veLai(e.currentTarget);
            scrollTo(0, 0);
          }}
        >
          {U('gfReset', 'Làm lại từ đầu')}
        </button>
      </p>
    </div>
  );
}
