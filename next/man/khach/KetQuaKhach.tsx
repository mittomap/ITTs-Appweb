import type { ReactNode } from 'react';
import { A } from '../nen/app';
import { Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { KhoiNguoiDay } from '../nen/kem1';
import { veLai } from '../nen/man';
import { G, KhaNangDat, KhuyenChonGoi, TheTocDo, coTheTocDo } from '../tu-van/chung';
import { MayTuVan } from '../tu-van/may';
import { HocPhiThang, K, NutZalo, U, type TrangThai } from './chung';
import { chonTocDo, traLoi, type DiToi } from './HoiLoTrinh';

/* Kết quả tư vấn của khách: số tuần, các chặng, học phí với thanh trượt số tháng, phần mua thêm, nút Mua là nút chính duy nhất; Zalo để nhẹ.
   Không có Học thử ở đây (anh 28/12/2026: "mục tiêu tư vấn để khách chốt mua"): Học thử nằm ở trang riêng trên menu.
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
      <div className="gx-res flex flex-col gap-4.5">
        <div className="gx-card">
          <h2 className="text-22 mx-0 mt-0 mb-2">{U('gfErrT', 'Chưa tính được lộ trình')}</h2>
          <p className="muted">{U('gfErr', 'App chưa có chặng học cho mức này. Bạn chọn lại hoặc hỏi tư vấn viên nhé.')}</p>
          {hoi}
        </div>
      </div>
    );
  if (!R.courses.length)
    return (
      <div className="gx-res flex flex-col gap-4.5">
        <div className="gx-card">
          <h2 className="text-22 mx-0 mt-0 mb-2">{U('gfHaveT', 'Bạn đã đạt mức này')}</h2>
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
      ? U('gfBelow', 'Chặng đầu tiên dành cho người ở mức {muc} nên vài bài đầu có thể hơi khó.', { muc: X.LD[bacDau][1] })
      : '',
    !R.cls && X.S.nowMode === 'test' && X.S.tested
      ? U('gfTestHint', 'Bài này chưa kiểm tra Nghe, Nói, Viết.')
      : '',
  ].filter(Boolean);
  const gm = R.cls ? 0 : +(R.sugMonths || (R.plan || {}).months || (R.plan || {}).mo || 0),
    GIO = K()
      .gio()
      .map((x) => +x[0]);
  if (!GIO.includes(+R.hpd)) GIO.push(+R.hpd);
  GIO.sort((a, b) => a - b);
  return (
    <div className="gx-res flex flex-col gap-4.5">
      <div className="gx-resg grid grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] gap-4.5 [align-items:start] max-900:grid-cols-[1fr]">
        <div className="gx-resl flex flex-col gap-3 min-w-0 max-900:contents">
          <div className="gx-card gx-route bg-[color:var(--gxP)] [box-shadow:none]">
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
              <div className="gx-hpd flex flex-col gap-2 mx-0 mt-1.5 mb-3.5 text-14 text-mute">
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
            <details className="gl-more mt-5 [border-top:1px_solid_var(--line)]">
              <summary>
                {(G().text || {}).moreT}
                <Icon ve="down" s={18} />
              </summary>
              <p className="gl-sub mx-0 mt-1 mb-0 text-17 font-semibold leading-[1.35]">{HE.sub}</p>
              <p className="gl-why">{R.cls ? SAY.hours : HE.big}</p>
              <ol className="gx-legs [list-style:none] mx-0 mt-0 mb-3 p-0 [&_li:first-child]:[border-top:0]">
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
              <Html h={A.curCmp(R.speeds[0].cid)} />
              <KhaNangDat R={R} />
            </details>
            {ghi.map((n) => (
              <p key={n} className="text-14 text-mute mx-0 mt-2 mb-0">
                {n}
              </p>
            ))}
          </div>
          <div className="gx-after grid grid-cols-[1fr_1fr] gap-3 max-900:grid-cols-[1fr]">
            <NutTaoTaiKhoan cls="gx-tile">
              <span className="w-10 h-10 rounded-12 bg-card grid place-items-center text-redI flex-none">
                <Icon ve="user" s={20} />
              </span>
              <span>
                <b>{U('gfSaveLink', 'Tạo tài khoản miễn phí')}</b>
                <small>{U('gfSaveHint', 'Lộ trình của bạn được giữ lại')}</small>
              </span>
              <Icon ve="next" s={16} />
            </NutTaoTaiKhoan>
          </div>
        </div>
        <div className="gx-card gx-buyc sticky top-[var(--dinh,84px)] max-900:static">
          {R.cls ? (
            zalo ? (
              <NutZalo cls="btn b-r gx-cta gx-solid" chu={U('gfClsBtn', 'Hỏi lịch lớp qua Zalo')} />
            ) : null
          ) : null}
          {R.cls ? (
            <div className="gx-cls mt-3.5">
              <b>{[U('gfClsT', 'Lớp cấp tốc'), X.ex, R.goal].join(' ')}</b>
              <p className="muted">
                {R.cls.fee
                  ? U('gfFeeCls1', 'Học phí lớp {gia}. Tư vấn viên sẽ báo lịch học.', { gia: A.money(R.cls.fee) })
                  : U('gfFeeCls', 'Tư vấn viên sẽ báo riêng học phí và lịch lớp.')}
              </p>
            </div>
          ) : (
            <>
              <HocPhiThang ex={R.exam} gm={gm} N={gm ? A.moNeedOf(R) : null} nhan={U('gxFeeT', 'Học phí')} dam gon={!!gm} R={K().tinhCaThem(X)} />
              <p className="gx-sm">{U('gxFeeNote', 'Chưa gồm lệ phí thi.')}</p>
              {/* tạm tắt mua: nút chính ở trên đã là Liên hệ tư vấn viên, chỉ giữ lối nhờ tìm cách kịp ngày thi */}
              {zalo && (A.muaOn() || treHan) ? (
                <NutZalo
                  cls="btn b-link"
                  chu={treHan ? U('gfLateZalo', 'Nhờ tư vấn viên tìm cách kịp ngày thi') : U('gxZalo', 'Hỏi thêm tư vấn viên qua Zalo')}
                />
              ) : null}
            </>
          )}
        </div>
      </div>
      {R.cls ? null : <KhoiNguoiDay theoBuoi ex={R.exam} daKiemTra={X.S.nowMode === 'test' && !!X.S.tested} />}
      <p className="flex gap-4.5 flex-wrap justify-center text-14 m-0">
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
