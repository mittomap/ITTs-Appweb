import { useState, type ReactNode } from 'react';
import { A } from '../nen/app';
import { Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { useDuLieu, veLai } from '../nen/man';
import { CauSaiKiemTra, Chon, G, KhaNangDat, KhuyenChonGoi, LopCapToc, TheTocDo, ThanhKeo, coTheTocDo, dien, muot, so } from './chung';
import { DanNguoiDay, KhungKetQua } from './khung';
import type { KetQua, LoiKetQua, DauKetQua, LuaChon } from './kieu';
import type { Buoc, MayTuVan } from './may';

/* Form Tư vấn đạt mục tiêu (trang #/chon-lo-trinh và khối tư vấn ở trang Khóa học): bên trái các câu hỏi, bên phải lộ trình tính ngay theo câu trả lời.
   Lam: chạy một việc của máy rồi vẽ lại, nút vừa bấm đứng yên; đánh dấu đang chọn dở để lần sau mở lại từ đúng câu hỏi đó thì còn nguyên (S.nhap, KhoaHoc.tsx) */
type Lam = (nut: Element | null, f: () => void) => void;
const TV = () => A.tuVan!;
const X = () => G().text || {};

/* Bài kiểm tra trình độ, nhiều đề, mỗi lần lấy ngẫu nhiên một đề của kỳ thi đang chọn (GOAL.test.sets; exam trống = mọi kỳ thi).
   trang: trang riêng #/kiem-tra-dau-vao; không thì nằm trong form (máy tính ở khung kết quả bên phải, điện thoại ngay dưới câu 3) */
export function KiemTra({ ex, trang, lam, dung }: { ex: string; trang?: boolean; lam: Lam; dung: (muc: string) => void }) {
  const D = TV().de,
    v = D.nay(ex),
    T = G().test || {},
    QS = D.cau(v),
    BO = D.bo(ex),
    de = BO.find((x) => x.id === v.set),
    n = Object.keys(v.ans).length;
  /* Bài ngắn lại (kết quả) hoặc đổi đề: kéo phần bài đang hiện (khung phải hay dưới câu 3) vào tầm mắt, không để màn hình trống */
  const thay = () => {
    setTimeout(() => {
      const x = [...document.querySelectorAll<HTMLElement>('.gl-tres, .gl-tq')].find((e) => e.offsetParent);
      if (x && x.getBoundingClientRect().top < 70) x.scrollIntoView({ behavior: muot(), block: 'center' });
    }, 30);
    if (trang) setTimeout(() => scrollTo(0, 0), 0);
  };
  if (v.done) {
    const L = D.muc(v);
    return (
      <div className="gl-tres">
        <span className="tag t-grn">
          <Icon ve="check" s={13} />
          {` Đúng ${D.dung(v)}/${QS.length} câu`}
        </span>
        <h3>{dien(T.resTitle || 'Bạn nên bắt đầu từ mức {muc}', { muc: L[1] })}</h3>
        <p className="muted">
          {T.resNote ||
            'App ước tính từ bài ngắn về ngữ pháp, từ vựng và đọc, chưa có phần nghe, nói, viết. Nếu muốn chắc hơn, bạn làm một đề Thi thử đủ 4 kỹ năng nhé.'}
        </p>
        <CauSaiKiemTra ds={QS} ans={v.ans} />
        <div className="gl-acts flex flex-wrap gap-2.5 mt-3">
          <button type="button" className="btn b-r" data-gtuse={L[0]} onClick={() => dung(L[0])}>
            {T.useBtn || 'Dùng kết quả này'}
          </button>
          <button
            type="button"
            className="btn b-o"
            data-gtredo=""
            onClick={(e) =>
              lam(e.currentTarget, () => {
                D.moi(ex, v.set);
                thay();
              })
            }
          >
            {BO.length > 1 ? T.redoBtn || 'Làm đề khác' : T.redoOne || 'Làm lại'}
          </button>
        </div>
      </div>
    );
  }
  const rieng = String((de && de.exam) || '').toUpperCase() === ex.toUpperCase(),
    da = `Đã làm ${n}/${QS.length} câu`;
  return (
    <>
      <p className={trang ? 'gl-intro' : 'muted gl-tintro mx-0 mt-1 mb-1.5 text-14'}>
        {dien(T.intro, { n: QS.length, phut: T.minutes || 5 })}
        {BO.length > 1 && rieng ? (
          <>
            {' '}
            <span className="tag t-gray">{dien(T.setTag || 'Đề {so}/{tong}', { so: BO.indexOf(de!) + 1, tong: BO.length })}</span>
          </>
        ) : null}
      </p>
      <ol key={v.set} className={'gl-tq [list-style:none] m-0 p-0 grid gap-3' + (trang ? '' : ' in')}>
        {QS.map((q, i) => (
          <li key={i} className={trang ? 'card pad' : 'px-0 py-3 [border-top:1px_solid_var(--line)] first:[border-top:0]'}>
            <p>
              <b>{i + 1 + '.'}</b>
              {' ' + q.q}
            </p>
            <div className="gl-opts" role="radiogroup" aria-label={'Câu ' + (i + 1)}>
              {q.o.map((o, j) => (
                <button
                  key={j}
                  type="button"
                  role="radio"
                  data-gt={i}
                  data-gtv={j}
                  aria-checked={v.ans[i] === j}
                  onClick={(e) =>
                    lam(e.currentTarget, () => {
                      v.ans[i] = j;
                      D.luu(v);
                    })
                  }
                >
                  {o}
                </button>
              ))}
            </div>
          </li>
        ))}
      </ol>
      <div className={'gl-tbar sticky bottom-3 flex justify-between items-center gap-3 mt-3.5 max-1023:bottom-[calc(8px_+_var(--tabh,0px))] max-1023:z-5' + (trang ? ' card pad' : '')}>
        <span>{da}</span>
        {trang ? null : (
          <span className="vh" aria-live="polite">
            {da}
          </span>
        )}
        <button
          type="button"
          className={'btn ' + (n < QS.length ? 'b-o' : 'b-r')}
          data-gtdone=""
          disabled={n < QS.length}
          onClick={(e) =>
            lam(e.currentTarget, () => {
              v.done = true;
              D.luu(v);
              thay();
            })
          }
        >
          {T.doneBtn || 'Xem kết quả'}
        </button>
      </div>
    </>
  );
}

/* ---------- Bên trái: các câu hỏi ---------- */
function TrinhDo({ M, R, B, lam, xong }: { M: MayTuVan; R: KetQua; B: Buoc; lam: Lam; xong: (cau: string) => void }) {
  const S = M.S,
    T = G().test || {},
    ex = R.exam,
    LD = A.goalState!.ladder(ex),
    bac = (x: string) => LD.findIndex((l) => l[0] === x),
    coDe = TV().de.co(ex);
  if (S.nowMode === 'test')
    return B.cho === 'kiem-tra' ? (
      <>
        <span className="muted max-1023:hidden">{T.sideNote || 'Bạn làm bài ở khung bên phải, làm xong là có gợi ý ngay.'}</span>
        {S.tested ? (
          <button type="button" className="btn btn-sm b-o mx-0 mt-1.5 mb-0" data-gtkeep="" onClick={(e) => lam(e.currentTarget, () => M.giuKetQuaCu())}>
            {T.keepBtn || 'Giữ kết quả cũ'}
          </button>
        ) : null}
        <div className="gl-tin hidden max-1023:block max-1023:w-full max-1023:mt-2">
          <KiemTra ex={ex} lam={lam} dung={(m) => {
            lam(null, () => M.dungKetQua(m));
            xong('now');
          }} />
        </div>
      </>
    ) : (
      <div className="flex flex-wrap gap-2.5 items-center p-3 rounded-12 bg-soft2 text-14">
        <span className="tag t-grn">
          <Icon ve="check" s={13} />
          {' Kết quả: ' + (LD.find((l) => l[0] === S.tested) || [, S.tested])[1]}
        </span>
        <button type="button" className="btn btn-sm b-o" data-gtagain="" onClick={(e) => lam(e.currentTarget, () => M.lamLaiKiemTra())}>
          {T.againBtn || 'Làm lại bài kiểm tra'}
        </button>
      </div>
    );
  return (
    <>
      {/* mức bằng hay cao hơn đầu ra thì không chào, như web */}
      <Chon
        q="now"
        ds={LD.filter((l) => !B.biet.dich || bac(R.goal) < 0 || bac(l[0]) < bac(R.goal) || (B.biet.nay && l[0] === R.now)).map((l): LuaChon => [l[0], l[1]])}
        nay={B.biet.nay ? R.now : ''}
        bam={(v, nut) => {
          lam(nut, () => M.traLoi('now', v));
          xong('now');
        }}
      />
      {/* Thẻ thấy rõ ngay dưới các mức, như màn khách (anh nhắc 23/12/2026: form mới không được mất bài kiểm tra nhanh). Bấm là làm tại chỗ, xong tự điền trình độ */}
      {coDe ? (
        <button type="button" className="gx-test gl-testc mt-2.5 pr-3.5 pl-2.5 py-2.5 gap-3 min-h-14 [&_b]:text-15 [&_b]:leading-[1.35] [&_small]:mt-0.25 [&_small]:text-mute" data-gq="nowMode" data-gv="test" onClick={(e) => lam(e.currentTarget, () => M.traLoi('nowMode', 'test'))}>
          <span className="gx-test-ic flex-none w-11 h-11 rounded-12 bg-card grid place-items-center text-redI">
            <Icon ve="test" s={20} />
          </span>
          <span>
            <b>{S.tested ? T.redoBtn || 'Làm đề khác' : T.cardT || 'Chưa chắc trình độ?'}</b>
            <small>{dien(T.cardS, { n: TV().de.cau(M.de()).length, phut: T.minutes || 5 })}</small>
          </span>
          <Icon ve="next" s={18} />
        </button>
      ) : null}
      {coDe && (G().hint || {}).now ? <small className="gl-hint tinh">{(G().hint || {}).now}</small> : null}
    </>
  );
}
/* Nút mốc (anh chọn 23/12/2026). Giá trị cũ, hoặc mốc chọn từ trước nay còn ít tuần hơn, không trùng mốc nào thì hiện thêm một nút cho đúng số đang tính */
const them = (L: number[], v: number) => (v > 0 && !L.includes(v) ? L.concat(v) : L).sort((a, b) => a - b);
function NgayThi({ M, lam, xong }: { M: MayTuVan; lam: Lam; xong: (cau: string) => void }) {
  const S = M.S,
    g = G(),
    moc = them((g.whenWeeks || [4, 8, 13, 26]).map(Number).filter((x) => x > 0), S.whenMode === 'range' ? +(S.when || 0) : 0),
    con = TV().tuan(S);
  return (
    <>
      <Chon
        q="whenPick"
        ds={moc.map((w): LuaChon => [w, A.goalWhenTx(w)]).concat([['date', g.whenDate || 'Chọn ngày'], ['none', g.whenNone || 'Chưa có lịch']])}
        nay={S.whenMode === 'range' ? +(S.when || 0) : S.whenMode || ''}
        n={3}
        bam={(v, nut) => {
          lam(nut, () => M.traLoi('whenPick', v));
          if (v !== 'date') xong('when');
        }}
      />
      {S.whenMode === 'date' ? (
        <>
          <input
            type="date"
            className="text-16 min-h-11 px-3 py-0 rounded-12 border-[1.5px] border-line bg-card text-ink max-w-65"
            id="gl-date"
            value={S.date || ''}
            min={A.today()}
            aria-label="Ngày thi"
            onChange={(e) => {
              const o = e.currentTarget;
              lam(o, () => M.ngayThi(o.value));
            }}
          />
          <small className={'gl-hint' + (S.date && con >= 0 ? ' tinh' : '')}>
            {!S.date ? 'Chọn ngày thi bạn đã đăng ký.' : con < 0 ? 'Ngày này đã qua, bạn chọn lại ngày thi sắp tới nhé.' : `Còn khoảng ${A.goalWhenTx(con)} tới ngày thi.`}
          </small>
        </>
      ) : S.whenMode === 'none' ? (
        <small className="gl-hint tinh">
          App tính theo số giờ bạn chọn và để dành sẵn thời gian ôn. Khi có ngày thi, bạn quay lại chọn để app tính sát hơn.
        </small>
      ) : (g.hint || {}).when ? (
        <small className="gl-hint tinh">{(g.hint || {}).when}</small>
      ) : null}
    </>
  );
}
/* Số tháng (bán theo tháng), học phí lớp, hoặc các gói khóa lẻ */
const chang = (R: KetQua, c: { id: string }) => TV().chang(c.id, c.id === (R.courses[0] || {}).id ? R.nowFrom : '');
function SoThang({ tre, M, R, lam, coLoiKhuyen }: { M: MayTuVan; R: KetQua; lam: Lam; coLoiKhuyen: boolean; tre?: boolean }) {
  const P = R.plan || {},
    co = R.courses.filter((c) => c.owned).map((c) => chang(R, c)),
    dangCo = co.join(', ');
  const nutToiUu = R.own ? (
    <div className="gl-optrow flex items-center gap-2 flex-wrap">
      <button type="button" className="btn btn-sm b-o" data-gbest="" onClick={(e) => lam(e.currentTarget, () => M.theoGoiY())}>
        <Icon ve="sparkle" s={14} />
        {' ' + (X().optBtn || 'Theo gợi ý tối ưu')}
      </button>
    </div>
  ) : null;
  if (R.byMonth && !R.cls) {
    const MX = R.plans.length,
      MS = Array.from({ length: MX }, (_, i) => i + 1),
      m = P.months || R.needMonths,
      gia = (x: number) => TV().giaThang(x, R.exam, R.goal),
      E = P.early && A.early(),
      uuDai = A.campLine(m, R.exam, gia, 'months', R.goal, false, R.needMonths),
      hienUuDai = !!uuDai && (!coLoiKhuyen || A.campLive(R.exam).length > 0 || (m === R.sugMonths && !/camp-l trong/.test(uuDai))) /* mời đổi sang mốc rẻ hơn: khối lời khuyên đã nói, kèm nút */,
      N = A.moNeedOf(R);
    return (
      <>
        <ThanhKeo
          q="months"
          moc={MS}
          nay={m}
          chu={(x) => x + ' tháng'} /* giá ghi một lần, cạnh nút chính */
          nhan="Số tháng học"
          vach={A.moMarks(MS, 'tháng')}
          goiY={tre ? undefined : R.sugMonths} /* chưa kịp ngày thi: số tháng này chỉ tới ngày thi, không gọi là app gợi ý */
          tha={(x) => lam(null, () => M.goi('mo:' + x))}
        />
        <p className="gl-note">
          {/* khối lời khuyên phía trên đã nói số tháng này vừa, thiếu hay dư: ở đây chỉ ghi học được tới ngày nào, không nhắc lại */}
          {coLoiKhuyen ? A.endLine(R.exam, m, A.moHet(R, m, A.UI_TEXT!.gxMoEnd, A.UI_TEXT!.gxMoEndT)) : A.moFit(m, N) || A.moTier()}
          {E ? <b>{` ${E.label}: giảm thêm ${E.moPct}% (${A.money(P.pre || 0)} còn ${A.money(P.price || 0)}).`}</b> : null}
        </p>
        {hienUuDai ? <Html h={uuDai} /> : null}
        {nutToiUu}
      </>
    );
  }
  return (
    <>
      {R.cls ? (
        <div className="sh-list">
          <div className="sh-opt on">
            <span className="sh-tx">
              <b>{((A.UI_TEXT || {}).gfClsT || 'Lớp cấp tốc') + ' ' + TV().tenMuc(R.cls.cid)}</b>
              <small>{`${R.courses[0].sessions} buổi trực tuyến có giáo viên, ${R.perWeek} buổi mỗi tuần, tự học thêm ${R.cls.selfMin} phút mỗi ngày`}</small>
            </span>
            <span className="sh-price">{R.cls.fee ? A.money(R.cls.fee) : 'Được tư vấn'}</span>
          </div>
        </div>
      ) : R.done ? (
        <p className="gl-note">{(X().doneT || 'Bạn đã học hết các bài của chặng này') + ', không cần mua thêm.'}</p>
      ) : !R.plans.length ? (
        <p className="gl-note">
          {`Bạn đã có đủ phần lộ trình ${dangCo} nên không cần mua thêm. Nếu muốn học xong sớm hơn, bạn chọn thêm cách ở phần gợi ý.`}
        </p>
      ) : (
        <>
          {co.length ? (
            <p className="gl-note" style={{ margin: '0 0 8px' }}>
              {`Đã có phần lộ trình ${dangCo} nên app không tính tiền phần này.`}
            </p>
          ) : null}
          <div className="sh-list">
            {R.plans.map((p) => (
              <label key={p.id} className={'sh-opt' + (P.id === p.id ? ' on' : '')}>
                <input type="radio" name="gl-plan" data-gplan={p.id} checked={P.id === p.id} onChange={(e) => lam(e.currentTarget, () => M.goi(p.id))} />
                <span className="sh-tx">
                  <b>
                    {p.bundle
                      ? A.planName((A.APP_PLANS || []).find((x) => x.id === p.id), R.exam)
                      : (p.n > 1 ? p.n + ' khóa lẻ ' : 'Khóa lẻ ') + p.months + ' tháng'}
                    {p.id === R.suggestedPlan ? (
                      <>
                        {' '}
                        <i className="sh-best not-italic text-12 font-bold px-2 py-0.5 ml-1.5 rounded-full bg-grnT text-grnI [vertical-align:2px] whitespace-nowrap inline-flex items-center gap-1">App gợi ý</i>
                      </>
                    ) : null}
                  </b>
                  <small>
                    {p.bundle ? `Cả lộ trình ${R.exam}, hạn chung ${p.months} tháng` : `${p.n > 1 ? 'Mỗi khóa hạn riêng ' : 'Hạn '}${p.months} tháng`}
                  </small>
                </span>
                <span className="sh-price">{A.money(p.price)}</span>
              </label>
            ))}
          </div>
        </>
      )}
      {nutToiUu}
    </>
  );
}
/* Năm câu hỏi. Số tháng và phần mua thêm chọn ở cột kết quả, ngay dưới lời khuyên (anh 28/12/2026) */
function CacCau({ M, R, B, lam, cau, xong }: { M: MayTuVan; R: KetQua; B: Buoc; lam: Lam; cau: number; xong: (cau: string) => void }) {
  const g = G(),
    Q = g.q || {},
    H = g.hint || {},
    S = M.S,
    GS = A.goalState!,
    LD = GS.ladder(R.exam),
    bac = (x: string | number) => LD.findIndex((l) => l[0] === x),
    XS = TV().kyThi(),
    tran = +(g.mHpdCap || 0) > 0 ? +g.mHpdCap! : 3 /* không cho chọn quá trần giờ/ngày */,
    gio = them((g.hpdOptions || [0.5, 1, 1.5, 2, 3]).map(Number).filter((x) => x > 0 && x <= tran), +(S.hpd || 0)),
    tl = (q: string) => (v: string, nut: Element) => {
      lam(nut, () => M.traLoi(q, v));
      if (q !== 'nowMode') xong(q);
    };
  const L: [string | undefined, ReactNode][] = [
    [
      Q.exam,
      <>
        {XS.length > 1 ? <Chon q="exam" ds={XS.map((e): LuaChon => [e, e])} nay={R.exam} bam={tl('exam')} /> : <b>{R.exam}</b>}
        <Html h={A.afiNote ? A.afiNote(R.exam) : ''} />
      </>,
    ],
    [
      Q.goal,
      <Chon
        q="goal"
        ds={GS.goals(R.exam).map((x): LuaChon => [x[0], x[0], x[1]])}
        nay={B.biet.dich ? R.goal : ''}
        tat={(v) => bac(v) >= 0 && bac(v) <= bac(R.now)}
        bam={tl('goal')}
      />,
    ],
    [
      Q.now,
      <div className="gl-pick flex flex-col gap-2.5">
        {TV().de.co(R.exam) && S.nowMode === 'test' ? (
          <div className="sh-seg" role="radiogroup">
            {[
              ['self', 'Tự chọn'],
              ['test', 'Làm bài kiểm tra'],
            ].map(([v, t]) => (
              <button key={v} type="button" role="radio" data-gq="nowMode" data-gv={v} aria-checked={S.nowMode === v} onClick={(e) => tl('nowMode')(v, e.currentTarget)}>
                {t}
              </button>
            ))}
          </div>
        ) : null}
        <TrinhDo M={M} R={R} B={B} lam={lam} xong={xong} />
      </div>,
    ],
    [
      Q.when,
      <div className="gl-pick flex flex-col gap-2.5">
        <NgayThi M={M} lam={lam} xong={xong} />
      </div>,
    ],
    [
      Q.hpd,
      <>
        <Chon q="hpd" ds={gio.map((h): LuaChon => [h, A.goalHpdTx(h)])} nay={+(S.hpd || 0)} n={gio.length > 5 ? 3 : 5} bam={tl('hpd')} />
        {H.hpd ? <small className="gl-hint tinh">{dien(H.hpd, { ngay: R.days })}</small> : null}
      </>,
    ],
  ];
  return L.map(([ten, than], i) => (
    <div key={i} className={'gl-q' + (i === cau ? ' nay' : '')}>
      <h3>
        <span>{i + 1}</span>
        {ten || ''}
      </h3>
      {than}
    </div>
  ));
}

/* ---------- Bên phải: kết quả ---------- */
/* Đường lộ trình theo tuần: từng chặng, luyện đề, dự phòng; ghim ngày thi */
function DuongTuan({ R }: { R: KetQua }) {
  const RW = R.cls ? R.weeks : R.ownW || R.weeks /* cùng số tuần với câu "xong sau khoảng" */,
    span = Math.max(RW, R.W || 0) || 1,
    con = (c: KetQua['courses'][0]) => c.sessions - (c.doneN || 0),
    tuHoc = R.courses.reduce((s, c) => s + (c.cls ? 0 : con(c)), 0) || 1,
    appW = RW * (R.appH / Math.max(1, R.appH + R.mockH)),
    pt = (w: number) => ((w / span) * 100).toFixed(2) + '%';
  const D = R.courses.map((c) => ({
    w: c.cls ? Math.ceil(c.sessions / R.perWeek) : (appW * con(c)) / tuHoc,
    cls: c.cls ? 'gv' : 'app',
    t: chang(R, c),
    d: (c.doneN ? 'còn ' + con(c) : c.sessions) + (c.cls ? ' buổi' : ' bài' + (c.owned ? ' · đã có' : c.content ? '' : ' · sắp mở')),
  }));
  /* kỳ thi chưa có đề thi thử (GOAL.noMock, vd TOEIC) thì không hứa luyện đề */
  if (R.mocks > 0) D.push({ w: Math.max(0.3, RW - D.reduce((s, x) => s + x.w, 0)), cls: 'de', t: 'Luyện đề', d: R.mocks + ' đề' });
  if (R.W > RW) D.push({ w: R.W - RW, cls: 'free', t: 'Ôn', d: 'dự phòng' });
  return (
    <>
      <div className="gl-road relative flex gap-0.75 h-11.5 rounded-10 overflow-hidden">
        {D.map((x, i) => (
          <div key={i} className={'gl-s-' + x.cls} style={{ flex: `0 0 calc(${pt(x.w)} - 3px)` }} title={x.t + ': ' + x.d}>
            {x.w / span > 0.18 ? (
              <>
                <b>{x.t}</b>
                <small>{x.d}</small>
              </>
            ) : null}
          </div>
        ))}
        {R.W ? <i className="absolute top-0 bottom-0 w-0.5 bg-ink" style={{ left: `calc(${pt(R.W)} - 1px)` }} /> : null}
      </div>
      <div className="gl-axis relative h-5 mt-1 text-12 text-faint [&_span]:absolute [&_span]:left-0 [&_span]:whitespace-nowrap">
        {R.W && R.W / span < 0.45 ? null : <span>Hôm nay</span>}
        <span
          className={'gl-end' + (R.W ? ' gl-ex' : '')}
          style={R.W && R.W / span <= 0.8 ? R.W / span < 0.2 ? { left: 0 } : { left: pt(R.W), transform: 'translateX(-50%)' } : { right: 0 }}
        >
          {R.W ? 'Thi · ' + A.goalWhenTx(R.W) + ' nữa' : 'Xong · ' + A.lauR(R)}
        </span>
      </div>
    </>
  );
}
const IcLienHe = () =>
  A.muaOn() ? null : (
    <>
      <Icon ve="chat" s={18} />{' '}
    </>
  );
function KetQuaTuVan({ M, R, lam, nhan }: { M: MayTuVan; R: KetQua; lam: Lam; nhan: () => void }) {
  const KN = A.goalState!.khuyen(M.S),
    muaTx = !A.muaOn() ? A.uiTx('tvBtn') : R.cls ? 'Đăng ký lớp' : (R.plan || {}).months ? A.uiTx('gxBuy', { thang: R.plan!.months! }) : 'Mua gói này',
    muaDuoc = !!(R.cls || R.cart.items.length || R.cart.mentor);
  if (R.done)
    return (
      <>
        <div className="gl-verdict flex gap-2.5 items-start justify-between flex-wrap">
          <h2>{X().doneT || 'Bạn đã học hết các bài của chặng này'}</h2>
        </div>
        <p className="gl-why">{X().doneS || 'Bạn có thể làm lại các câu sai, hoặc chọn mức cao hơn ở câu 2.'}</p>
        <div className="gl-sec mt-5 gl-buy">
          {R.totalPrice ? (
            <div className="gl-total grid grid-cols-[repeat(2,minmax(0,1fr))] gap-2.5 mt-3 max-559:gap-1.5 max-559:[&_div]:p-2">
              <div>
                <b>{A.money(R.totalPrice)}</b>
                <span>tổng tiền</span>
              </div>
            </div>
          ) : null}
          <div className="gl-acts flex flex-wrap gap-2.5 mt-3">
            {muaDuoc ? (
              <button type="button" className="btn b-r" data-gbuy="" onClick={() => M.mua()}>
                <IcLienHe />
                {muaTx}
              </button>
            ) : null}
            <a className={'btn ' + (muaDuoc ? 'b-o' : 'b-r')} href={A.url.practice()}>
              {X().doneBtn2 || 'Vào Luyện tập'}
            </a>
          </div>
        </div>
      </>
    );
  const g = G(),
    P = R.plan || {},
    SAY: LoiKetQua = A.goalSay(R, g),
    HE: DauKetQua = A.goalHead(R, g, A.goalSoon(R)),
    theToc = coTheTocDo(R),
    C = R.courses,
    co = C.some((c) => c.owned),
    tre = !!KN && KN.st === 'late',
    L = A.goalLeft(R) /* người đã mua: thời gian còn lại so với lộ trình này. Đủ hạn thì nút chính là nhận lộ trình, thiếu thì gia hạn, vẫn cho học luôn */,
    LT = A.goalLeftTx,
    cuaMinh = !!L && L.st !== 'khac',
    muaL = !L || !A.muaOn() ? muaTx : L.st === 'khac' ? LT('buy', { kythi: R.exam }) : L.st === 'du' ? LT('extra') : LT('renew', { thang: P.months || L.thang });
  const nutNhan = (cls: string, k: string) => (
    <button type="button" className={'btn ' + cls} data-gaccept="" onClick={nhan}>
      {LT(k)}
    </button>
  );
  const don = A.ordFor ? A.ordFor(R.exam) : null; /* đơn của kỳ thi này đang chờ xác nhận: nút chính mở đơn, không tạo đơn thứ hai */
  const nutMua = (cls: string) =>
    don ? (
      <button type="button" className={'btn ' + cls} data-ordwait={don.oid}>
        {A.uiTx('ordSee')}
      </button>
    ) : (
      <button type="button" className={'btn ' + cls} data-gbuy="" onClick={() => M.mua()}>
        <IcLienHe />
        {muaL}
      </button>
    );
  return (
    <>
      {/* đã báo chuyển khoản, đang chờ trung tâm xác nhận: nhắc trước, kẻo mua thêm lần nữa */}
      <Html h={A.ordSaid && A.ordSaid() && A.ordCard ? A.ordCard() : ''} />
      <KhungKetQua
        phan={[
          {
            id: 'kn',
            ten: X().tabKn || 'Gợi ý',
            than: (
              <>
      {KN ? (
        <KhuyenChonGoi
          K={KN}
          doi={(d, nut) => lam(nut, () => M.doiTheo(d))}
          dan={<DanNguoiDay R={R} viSao={KN.nguoi && KN.nguoi.kind === 'buoi' ? KN.nguoi.s : ''} />}
          hoanTac={M.S.undo ? (nut) => lam(nut, () => M.hoanTac()) : null}
        />
      ) : null}
              </>
            ),
          },
          theToc || R.lop
            ? {
                id: 'td',
                ten: X().tabTd || 'Tốc độ',
                than: (
                  <>
      {theToc ? (
        <TheTocDo S={M.S} R={R} gan="data-gq" chon={(v, nut) => lam(nut, () => M.tocDo(v))} dat={(v, nut) => lam(nut, () => M.datTocDo(v))} />
      ) : null}
                    <LopCapToc R={R} doi={(co, nut) => lam(nut, () => M.lop(co))} />
                  </>
                ),
              }
            : null,
          {
            id: 'ct',
            ten: X().tabCt || 'Chi tiết',
            than: (
              <>
        <p className="gl-sub mx-0 mt-1 mb-0 text-17 font-semibold leading-[1.35]">{HE.sub}</p>
        <p className="gl-why">{R.cls || R.doneN ? SAY.hours : HE.big}</p>
        <DuongTuan R={R} />
        <div className="flex flex-wrap gap-y-1 gap-x-4.5 mt-2 text-14 text-mute">
          {C.map((c, i) => (
            <span key={i}>
              {C.length > 1 && A.curBtn(c.id) ? chang(R, c) + ' ' : null}
              <Html h={A.curBtn(c.id)} />
            </span>
          ))}
          <Html h={A.curCmp(R.speeds[0].cid)} />
        </div>
        <KhaNangDat R={R} />
        <p className="gl-note">{dien((R.cls && X().noteCls) || X().note, { hb: R.cls ? so(R.hb) : R.hbs.map(so).join(' đến '), hd: so(R.hd) })}</p>
              </>
            ),
          },
        ]}
        gia={
          <>
      {L ? (
        <div className={'gl-left flex gap-2.5 items-start mx-0 mt-3.5 mb-0 px-3.5 py-3 rounded-14 bg-soft2 text-15 leading-[1.5] [&.ok]:bg-grnT [&_p]:m-0 [&>svg]:flex-none [&>svg]:mt-0.5 [&>svg]:text-acI ' + (L.tre && L.st !== 'het' ? '' : { du: 'ok', thieu: 'low', het: 'low', khac: '' }[L.st])} role="status">
          <Icon ve="clock" s={18} />
          <div>
            <p>{L.cau}</p>
            {L.nhanh ? (
              <p className="gl-lf mt-1.5! text-14">
                {L.nhanh + ' '}
                <button type="button" className="btn b-link" data-gq="hpd" data-gv={L.gio} onClick={(e) => lam(e.currentTarget, () => M.traLoi('hpd', String(L.gio)))}>
                  {LT('nhanhBtn', { gio: A.goalHm(L.gio!) })}
                </button>
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
      {/* gói đang có đủ dùng: khối lời khuyên đã nói, không bày thêm mục chọn số tháng trống */}
      {R.cls || R.done || R.plans.length ? (
        <div className="gl-sec mt-5">
          <h3>{R.cls ? X().classFee || 'Học phí lớp' : L && L.st !== 'khac' ? X().planTitleH : tre ? X().pickLate : X().planTitle}</h3>
          <SoThang tre={tre} M={M} R={R} lam={lam} coLoiKhuyen={!!KN} />
        </div>
      ) : null}
        {R.renew && !R.byMonth ? (
          <p className="gl-note">
            {dien(X().renewNote || 'Chặng {chang} của bạn còn {ngay} ngày, chưa đủ để học hết, nên app tính thêm thời gian cho chặng này.', {
              chang: TV().cacChang(R.renew),
              ngay: R.renew.map((c) => c.left).join(', '),
            })}
          </p>
        ) : null}
        {/* gói tháng: câu A.moFit dưới thanh trượt đã nói thiếu / dư, không lặp */}
        {R.planShort && !R.byMonth ? (
          <p className="gl-note">{`Lộ trình của bạn dài hơn gói này khoảng ${R.planShort} tháng, nên khi gần hết hạn, bạn sẽ cần gia hạn thêm.`}</p>
        ) : null}
            <div className="tv-mua gl-buy">
              {cuaMinh && !muaDuoc ? null : (
                <p className="tv-tien">
                  <b>{R.totalPrice ? A.money(R.totalPrice) : R.cls ? 'Được tư vấn' : '0đ'}</b>
                  <small>{R.soonOn.length ? 'chưa gồm phần sắp có' : !R.cls && P.months ? dien(tre && P.months <= R.sugMonths ? X().moLate : '{thang} tháng', { thang: P.months }) : !R.totalPrice && co ? 'đã có khóa' : 'tổng tiền'}</small>
                </p>
              )}
        <div className="gl-acts flex flex-wrap gap-2.5">
          {cuaMinh ? (
            <>
              {L!.st === 'du' ? nutNhan('b-r', 'accept') : null}
              {muaDuoc ? nutMua(L!.st === 'du' ? 'b-o' : 'b-r') : null}
              {L!.st === 'thieu' ? nutNhan('b-o', 'acceptLow') : null}
            </>
          ) : muaDuoc ? (
            nutMua('b-r')
          ) : (
            <a className="btn b-r" href={A.url.course(C[0].id)}>
              Vào học
            </a>
          )}
          {/* tạm tắt mua: nút chính đã là Liên hệ tư vấn viên, không bày hai nút cùng việc */}
          {A.consultOn() && (A.muaOn() || don || !muaDuoc) ? (
            <button type="button" className="btn b-o" data-gconsult="" onClick={() => M.hoiTuVan()}>
              {A.consultZalo() ? (
                <>
                  <Icon ve={A.muaOn() ? 'zalo' : 'chat'} s={16} />
                  {' ' + (A.muaOn() ? A.consultCfg().zaloBtn || 'Nhắn Zalo tư vấn' : A.uiTx('tvBtn'))}
                </>
              ) : (
                A.consultCfg().title || 'Hỏi tư vấn trước'
              )}
            </button>
          ) : null}
        </div>
            </div>
          </>
        }
      />
    </>
  );
}

/* Thứ tự câu hỏi, trùng CacCau */
const CAU = ['exam', 'goal', 'now', 'when', 'hpd'];
export function BoTuVan({ M, nhan }: { M: MayTuVan; nhan?: () => void }) {
  useDuLieu();
  const [dangO, datO] = useState<number | null>(null),
    [moi] = useState(() => !!M.buoc(M.xem()).cho); /* mở form lúc chưa trả lời: ngày thi, giờ học đang để sẵn thì chưa tính là đã trả lời */
  const R = M.xem();
  if (!R.ok) return <div className="card pad">Chưa có khóa nào để gợi ý.</div>;
  const B = M.buoc(R),
    T = G().test || {},
    lam: Lam = (nut, f) => {
      f();
      M.S.nhap = 1;
      veLai(nut);
    },
    du = !B.cho /* đủ để tính kết quả (máy tính hiện ngay) */,
    /* Điện thoại: mỗi lần một câu, đủ câu trả lời thì tới kết quả (cau = 5); máy tính hiện câu hỏi và kết quả cạnh nhau, không đọc cau */
    tk = M.S.tk || {},
    xong = du && (!moi || !!(tk.when && tk.hpd)),
    thieu = CAU.findIndex((k) => (k === 'exam' ? TV().kyThi().length > 1 && !tk.exam && !B.biet.dich : k === 'goal' ? !B.biet.dich : k === 'now' ? !B.biet.nay : !xong && !tk[k])),
    cau = B.cho === 'kiem-tra' ? 2 : B.cho === 'qua-ngay' ? 3 : dangO === null ? (xong || thieu < 0 ? 5 : thieu) : dangO;
  const toi = (n: number) => {
      datO(n);
      setTimeout(() => {
        const o = document.querySelector('.tv-bo');
        if (A.rongMan() < 1024 && o && o.getBoundingClientRect().top < 0) o.scrollIntoView({ block: 'start' });
      }, 0);
    },
    /* trả lời xong câu q: tới câu chưa trả lời kế tiếp, đủ rồi thì tới kết quả */
    traXong = (q: string) => {
      const t = M.S.tk || {},
        b = M.buoc(M.tinh()).biet,
        con = CAU.findIndex((k) => (k === 'exam' ? false : k === 'goal' ? !b.dich : k === 'now' ? !b.nay : !t[k] && CAU.indexOf(k) > CAU.indexOf(q)));
      toi(con < 0 ? 5 : con);
    },
    S = M.S,
    muc = A.goalState!.ladder(R.exam).find((l) => l[0] === R.now),
    /* câu đã trả lời: hàng nhãn trên đầu (điện thoại), bấm để sửa */
    daTra = (
      [
        ['exam', R.exam],
        ['goal', B.biet.dich ? R.goal : ''],
        ['now', B.biet.nay ? (muc ? muc[1] : R.now) : ''],
        ['when', !tk.when && !xong ? '' : S.whenMode === 'date' ? (S.date ? S.date.split('-').reverse().join('/') : '') : S.whenMode === 'none' ? G().whenNone || 'Chưa có lịch' : A.goalWhenTx(+(S.when || 0))],
        ['hpd', !tk.hpd && !xong ? '' : A.uiTx('gxHpdV', { gio: A.goalHpdTx(+(S.hpd || 0)) })],
      ] as [string, string][]
    ).filter((x) => x[1]);
  return (
    <>
      <div className={'tv-bo' + (B.cho === 'chua-du' ? ' tv-hoi' : '')} data-cau={cau} data-chua={xong ? undefined : ['when', 'hpd'].filter((k) => !tk[k]).join(' ') || undefined}>
        <div className="tv-dau">
          <div className="gx-steps flex gap-1.5">
            {CAU.map((k, i) => (i < cau || xong ? <button key={k} type="button" className={i <= cau ? 'on' : ''} data-tvcau={i} aria-label={A.uiTx('gxProgGo', { i: i + 1 })} onClick={() => toi(i)} /> : <i key={k} className={i <= cau ? 'on' : ''} />))}
          </div>
          <div className="gx-picks">
            {daTra.map(([k, v]) => (
              <button key={k} type="button" className={'gx-pick' + (CAU[cau] === k ? ' on' : '')} data-tvcau={CAU.indexOf(k)} onClick={() => toi(CAU.indexOf(k))}>
                {v}
                <Icon ve="pen" s={12} />
              </button>
            ))}
          </div>
        </div>
        <section className={'card gl-qs' + (B.cho === 'chua-du' ? ' gl-cho' : '')} aria-label="Câu hỏi">
          <CacCau M={M} R={R} B={B} lam={lam} cau={cau} xong={traXong} />
          {/* chưa đủ câu trả lời: không bày cột kết quả (anh 30/12/2026), form rộng cả khung, câu hỏi chia hai cột; cuối form nhắc còn thiếu câu nào */}
          {B.cho === 'chua-du' ? (
            <p className="gl-hint gl-con" role="status">
              {B.biet.dich
                ? X().waitNow || 'Bạn chọn trình độ hiện tại ở câu 3 nhé.'
                : B.biet.nay
                  ? X().waitGoal || 'Bạn chọn mức cần đạt ở câu 2 nhé.'
                  : X().waitBoth || 'Bạn chọn mức cần đạt và trình độ hiện tại nhé.'}
            </p>
          ) : null}
          <div className="tv-di">
            {cau > 0 ? (
              <button type="button" className="btn btn-sm b-o" data-tvlui="" onClick={() => toi(cau - 1)}>
                <Icon ve="prev" s={14} />
                {' ' + A.uiTx('gfPrev')}
              </button>
            ) : null}
            {xong || cau === 3 && !!tk.when ? (
              <button type="button" className="btn btn-sm b-r" data-tvxong="" onClick={() => toi(xong ? 5 : cau + 1)}>
                {(xong ? A.uiTx('gxSeeRes') : A.uiTx('gfNextQ')) + ' '}
                <Icon ve="next" s={14} />
              </button>
            ) : null}
          </div>
        </section>
        {B.cho === 'chua-du' ? null : (
          <section
            className={'card gl-res' + (B.cho === 'kiem-tra' ? ' testing' : '')}
            id="gl-res"
            aria-live={B.cho === 'kiem-tra' ? undefined : 'polite'}
          >
            {B.cho === 'kiem-tra' ? (
              <>
                <div className="gl-tright max-1023:hidden">
                  <div className="gl-verdict flex gap-2.5 items-start justify-between flex-wrap">
                    <h2>{T.title || 'Kiểm tra trình độ'}</h2>
                  </div>
                  <KiemTra ex={R.exam} lam={lam} dung={(m) => lam(null, () => M.dungKetQua(m))} />
                </div>
                <p className="gl-why hidden max-1023:block">
                  {T.phoneNote ||
                    'Bạn làm bài kiểm tra ở câu 3 phía trên, làm xong thì gợi ý lộ trình sẽ hiện ở đây. Nếu đã biết trình độ của mình, bạn bấm "Tự chọn" nhé.'}
                </p>
              </>
            ) : B.cho === 'qua-ngay' ? (
              <>
                <div className="gl-verdict flex gap-2.5 items-start justify-between flex-wrap">
                  <h2>Ngày thi đã qua</h2>
                  <span className="tag t-amb">Chọn lại</span>
                </div>
                <p className="gl-why">Bạn chọn ngày thi sắp tới, hoặc chọn số tháng nếu chưa biết ngày.</p>
              </>
            ) : (
              <KetQuaTuVan M={M} R={R} lam={lam} nhan={nhan || (() => M.nhan())} />
            )}
          </section>
        )}
      </div>
    </>
  );
}
