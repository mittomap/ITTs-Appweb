import { useLayoutEffect, type ReactNode } from 'react';
import { A } from '../nen/app';
import { Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, useDuLieu, veLai } from '../nen/man';
import { CauSaiKiemTra, G, muot } from '../tu-van/chung';
import type { CauKiemTra, LuaChon } from '../tu-van/kieu';
import { DaChon, Hinh, K, NutZalo, TenBe, U, type TrangThai } from './chung';
import { KetQuaKhach } from './KetQuaKhach';
import { TrangKhach } from './TrangKhach';

/* Tư vấn lộ trình của khách (#/tu-van): mỗi màn một câu, 5 câu (tốc độ chọn ở kết quả): Thi gì → Cần đạt mức nào → Cần chứng chỉ khi nào
   → Trình độ hiện tại (làm bài 10 câu ngay tại chỗ, đề ngẫu nhiên không lặp, hoặc tự chọn) → Mỗi ngày học bao lâu.
   Máy tính: cột phải là lộ trình hình thành dần. Trả lời xong: màn kết quả (KetQuaKhach.tsx). Câu trả lời lưu trên máy (A.goalState), khách quay lại thì tiếp đúng câu đang dở,
   hoặc mở thẳng kết quả. Đang ở câu nào: A.khach.nay().step */
const LOI: Record<string, string> = {
  exam: 'Mình hỏi vài câu ngắn thôi, xong là có lộ trình cho bạn.',
  goal: 'Biết mức cần đạt thì mình mới chọn đúng chặng.',
  when: 'Có hạn thì mình chia bài cho vừa sức bạn.',
  now: 'Làm 10 câu là biết bạn đang ở đâu. Hoặc bạn tự chọn cũng được.',
  hpd: 'Bạn chọn mức mình giữ đều được nha.',
};

/* ---------- Đi giữa các câu. Nút Back của trình duyệt, vuốt back trên điện thoại: lùi một câu, không thoát trang (mỗi câu là một mục lịch sử) ---------- */
const lenDau = () =>
  setTimeout(() => {
    const e = document.querySelector('.gx-qcol, .gx-res');
    if (e && e.getBoundingClientRect().top < 0) scrollTo({ top: 0 });
  }, 0);
function toi(buoc: string) {
  const cu = K().buoc() || K().nay().step;
  K().datBuoc(buoc);
  const moi = K().nay().step;
  if (moi !== cu)
    try {
      history.pushState({ gx: moi }, '');
    } catch (e) {
      /* trình duyệt chặn: thôi */
    }
  lenDau();
}
/* vòng chấm 2: đi tới câu CHƯA trả lời (trả lời ở màn đầu rồi thì không hỏi lại); sửa một câu cũ khi đã đủ thì về thẳng kết quả */
function keTiep(vua: string) {
  K().datBuoc('');
  const X = K().nay();
  K().datBuoc(vua);
  toi(X.done ? 'res' : X.left[0]);
}
export type DiToi = (buoc: string, nut: Element | null) => void;
const diToi: DiToi = (buoc, nut) => {
  K().de.luu(null);
  toi(buoc);
  veLai(nut);
};

/* ---------- Trả lời một câu ---------- */
export function traLoi(k: string, v: string, nut: Element | null) {
  const X = K().nay(),
    GS = A.goalState!,
    luu = K().luu;
  if (k === 'exam') {
    if (!v || v === '?') {
      luu({ exam: '', goal: '' }, { unsure: v ? 1 : 0, goal: 0 });
      K().datBuoc('exam');
      return veLai(nut);
    }
    if (v !== X.S.exam) luu({ exam: v, goal: '', now: '', tested: '', nowMode: 'self' }, { unsure: 0, goal: 0, now: 0, score: '' });
    else luu({ exam: v }, { unsure: 0 });
    A.setGuestExam(v);
    K().de.luu(null);
  }
  if (k === 'purpose') {
    const [ex, goal] = v.split(' '),
      LD = GS.ladder(ex),
      bac = (m: string) => LD.findIndex((l) => l[0] === m),
      giu = ex === X.S.exam && X.now && goal && bac(X.now) < bac(goal); /* cùng kỳ thi, mức đang có còn thấp hơn mục tiêu: giữ, không hỏi lại (vòng chấm 2) */
    if (giu) luu({ exam: ex, goal }, { unsure: 0, goal: 1 });
    else luu({ exam: ex, goal: goal || '', now: '', tested: '', nowMode: 'self' }, { unsure: 0, goal: goal ? 1 : 0, now: 0 });
    A.setGuestExam(ex);
  }
  if (k === 'goal') {
    /* mức đang có bằng hay cao hơn mục tiêu mới: hỏi lại trình độ, không lặng lẽ tư vấn mức khác */
    const LD = GS.ladder(X.ex),
      bac = (m: string) => LD.findIndex((l) => l[0] === m);
    if (X.now && bac(v) >= 0 && bac(X.now) >= bac(v)) luu({ goal: v, now: '', tested: '', nowMode: 'self' }, { goal: 1, now: 0, score: '' });
    else luu({ goal: v }, { goal: 1 });
  }
  if (k === 'when' && v === 'date') {
    luu({ whenMode: 'date' }, { wd: 1, when: 0 });
    K().datBuoc('when');
    setTimeout(() => {
      const o = document.getElementById('gx-date');
      if (o) o.focus();
    }, 60);
    return veLai(nut);
  }
  if (k === 'when') luu(v === 'none' ? { whenMode: 'none' } : { whenMode: 'range', when: +v, whenAt: A.today() }, { when: 1 });
  if (k === 'now') {
    luu({ now: v, nowMode: 'self', tested: '' }, { now: 1, score: '', selfNow: '' });
    K().de.luu(null);
  }
  if (k === 'hpd') {
    luu({ hpd: +v }, { hpd: 1 });
    if (X.step === 'res') return veLai(nut);
  }
  keTiep(X.step);
  veLai(nut);
}

/* ---------- Các lựa chọn của một câu ---------- */
function LuaChonTo({ k, ds, nay }: { k: string; ds: LuaChon[]; nay: string | number }) {
  return (
    <div key={k} data-so={ds.some((x) => x[2]) ? ds.length : ds.length > 2 ? 'gon' : 2} className="gx-opts grid gap-2.5 can-hover:[&>button:hover]:bg-soft2 [&>button:active]:[transform:translateY(1px)]" role="radiogroup">
      {ds.map(([v, ten, phu]) => (
        <button key={v} type="button" role="radio" data-gf={k} data-gv={v} aria-checked={String(nay) === String(v)} onClick={(e) => traLoi(k, String(v), e.currentTarget)}>
          <span>
            <b>{ten}</b>
            {phu ? <small>{phu}</small> : null}
          </span>
          <Icon ve="next" s={18} />
        </button>
      ))}
    </div>
  );
}
function CauKyThi({ X }: { X: TrangThai }) {
  if (!X.ex && X.f.unsure)
    return (
      <>
        <LuaChonTo
          k="purpose"
          ds={K()
            .mucDich()
            .map(([ten, ex, dau]): LuaChon => [ex + ' ' + dau, ten, U('gxSug', 'Gợi ý: {v}', { v: ex + (dau ? ' ' + dau : '') })])}
          nay=""
        />
        <p className="text-[14.5px] text-mute mx-0 mt-3.5 mb-0">
          {U('gfWhyHint', 'Mỗi nơi có yêu cầu riêng, bạn nên hỏi lại nơi nhận chứng chỉ.')}
        </p>
        {A.zaloNo() ? <NutZalo cls="btn b-zalo" chu={U('gfWhyZalo', 'Hỏi tư vấn viên qua Zalo')} /> : null}
        <div className="flex justify-between gap-2.5 mt-4.5">
          <button type="button" className="btn btn-sm b-o" data-gf="exam" data-gv="" onClick={(e) => traLoi('exam', '', e.currentTarget)}>
            <Icon ve="prev" s={14} />
            {' ' + U('gfPrev', 'Câu trước')}
          </button>
        </div>
      </>
    );
  const D: Record<string, string> = {
    VSTEP: U('gxExV', 'Bậc 3, bậc 4 để tốt nghiệp, thi công chức, học thạc sĩ'),
    APTIS: U('gxExA', 'Kỳ thi của British Council, cho người cần B1 hoặc B2'),
    TOEIC: U('gxExT', 'Thường dùng khi đi làm, từ 450 đến 750 điểm'),
  };
  return (
    <LuaChonTo
      k="exam"
      ds={A.tuVan!
        .kyThi()
        .map((e): LuaChon => [e, e, D[e] || ''])
        .concat([['?', U('gUnsure', 'Chưa rõ'), U('gxExU', 'Bạn cho biết mục đích, app gợi ý kỳ thi')]])}
      nay={X.ex}
    />
  );
}
function CauNgayThi({ X }: { X: TrangThai }) {
  const theoNgay = X.S.whenMode === 'date';
  const dung = (nut: Element) => {
    const v = (document.getElementById('gx-date') as HTMLInputElement).value;
    if (!v || v < A.today()) return A.toast(U('gxDateBad', 'Bạn chọn ngày thi sắp tới nhé'));
    K().luu({ whenMode: 'date', date: v }, { when: 1, wd: 0 });
    keTiep('when');
    veLai(nut);
  };
  return (
    <>
      <LuaChonTo k="when" ds={K().mocNgay(X.when)} nay={X.when || (theoNgay && X.f.wd ? 'date' : '')} />
      {theoNgay && (X.f.wd || X.when === 'date') ? (
        <div className="gx-date">
          <input type="date" className="text-16 min-h-11 px-3 py-0 rounded-12 border-[1.5px] border-line bg-card text-ink max-w-65" id="gx-date" defaultValue={X.S.date || ''} min={A.today()} aria-label={U('gxDateL', 'Ngày thi')} />
          <button type="button" className="btn b-r" data-gxdate="" onClick={(e) => dung(e.currentTarget)}>
            {U('gxDateB', 'Dùng ngày này')}
          </button>
        </div>
      ) : null}
      <p className="text-[14.5px] text-mute mx-0 mt-3.5 mb-0">{(G().hint || {}).when || ''}</p>
    </>
  );
}

/* ---------- Trình độ hiện tại, bài kiểm tra ngắn làm ngay trong câu này ---------- */
function BaiKiemTra() {
  const D = K().de,
    t = D.nay()!,
    QS = D.cau(t.ex, t.set),
    q = QS[t.i],
    cuoi = t.i + 1 === QS.length;
  if (!q) return null;
  const chon = (j: number, xong: boolean, nut: Element) => {
    D.traLoi(t, j, xong);
    veLai(nut);
  };
  return (
    <div className="gf-test grid gap-3" aria-live="polite">
      <div className="flex justify-between gap-2.5 items-baseline">
        <b>{U('gfTestT', 'Kiểm tra trình độ')}</b>
        <span className="muted">{U('gfTestN', 'Câu {i}/{n}', { i: t.i + 1, n: QS.length })}</span>
      </div>
      <i className="gf-bar block h-1.5 [border-radius:99px] bg-soft overflow-hidden motion-reduce:[&_b]:[transition:none]">
        <b style={{ width: Math.round((t.i / QS.length) * 100) + '%' }} />
      </i>
      <p className="m-0 text-[16.5px] leading-[1.5] font-medium">{q.q}</p>
      <div key={t.i} className="gl-opts gf-opts grid grid-cols-[minmax(0,1fr)]" role="radiogroup">
        {(t.perm[t.i] || q.o.map((_, j) => j)).map((j) => (
          <button key={j} type="button" role="radio" data-gfa={j} aria-checked={t.ans[t.i] === j} onClick={(e) => chon(j, false, e.currentTarget)}>
            {q.o[j]}
          </button>
        ))}
      </div>
      {cuoi && t.ans[t.i] != null ? (
        <button type="button" className="btn b-r" data-gfa={t.ans[t.i]} data-gfend="" onClick={(e) => chon(t.ans[t.i], true, e.currentTarget)}>
          {U('gfEnd', 'Xem kết quả')}
        </button>
      ) : null}
      <div className="gf-tf flex justify-between items-center gap-2.5 flex-wrap">
        {t.i ? (
          <button
            type="button"
            className="btn btn-sm b-o"
            data-gfprev=""
            onClick={(e) => {
              t.i = Math.max(0, t.i - 1);
              D.luu(t);
              veLai(e.currentTarget);
            }}
          >
            <Icon ve="prev" s={14} />
            {' ' + U('gfPrev', 'Câu trước')}
          </button>
        ) : (
          <span />
        )}
        <button
          type="button"
          className="btn b-link gf-sub text-mute font-medium underline [text-underline-offset:3px]"
          data-gfquit=""
          onClick={(e) => {
            D.luu(null);
            veLai(e.currentTarget);
          }}
        >
          {U('gfQuit', 'Dừng bài để tự chọn trình độ')}
        </button>
      </div>
      <small className="muted">{U('gfTestNote', 'Câu hỏi đi từ dễ đến khó. Câu nào không biết, bạn cứ chọn đáp án thấy hợp lý nhất.')}</small>
    </div>
  );
}
/* Kết quả bài vừa làm. Bài xếp khác mức khách tự chọn thì nói vì sao và cho chọn (vòng chấm 2) */
function KetQuaKiemTra({ X }: { X: TrangThai }) {
  const tuChon = String(X.f.selfNow || ''),
    cu = X.LD.some((l) => l[0] === tuChon) ? tuChon : '',
    khac = !!cu && cu !== X.S.tested,
    can = String(X.f.nextNeed || '')
      .split('|')
      .filter(Boolean),
    vua = K().de.vua(),
    cauVua: CauKiemTra[] = vua && vua.ex === X.ex ? K().de.cau(vua.ex, vua.set) : [];
  return (
    <div className="gx-tres flex gap-3 items-start bg-grnT rounded-14 px-4 py-3.5 mx-0 mt-0 mb-3.5 [&_b]:text-16 [&_p]:mx-0 [&_p]:mt-1 [&_p]:mb-2.5" role="status">
      <span className="flex-none w-8.5 h-8.5 rounded-[50%] bg-white grid place-items-center text-grnI">
        <Icon ve="check" s={20} />
      </span>
      <div>
        <b>{U('gxTestResT', 'Kết quả: đúng {s} câu', { s: X.f.score })}</b>
        {khac ? (
          <>
            <p>
              {U('gxTestDiff', 'Bạn tự chọn {tu}, bài kiểm tra xếp {muc}.', { tu: cu, muc: X.S.tested }) +
                (can.length === 2 ? ' ' + U('gxTestNeed', 'Đúng từ {can} câu thì app xếp {tren}.', { can: can[0], tren: can[1] }) : '')}
            </p>
            <p className="gx-sm">
              {U('gxTestWhy', 'Mức đang có khác thì số chặng khác, nên thời gian và học phí đổi theo. Bạn chọn mức nào cũng được.')}
            </p>
          </>
        ) : (
          <p>
            {U('gxTestRes', 'App xếp bạn ở mức {muc}. Bạn vẫn đổi được ở danh sách bên dưới.', {
              muc: (X.LD.find((l) => l[0] === X.S.tested) || [, X.S.tested])[1],
            })}
          </p>
        )}
        {vua ? <CauSaiKiemTra ds={cauVua} ans={vua.ans} /> : null}
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn b-r gx-solid" data-gxstep={X.left[0] || 'res'} onClick={(e) => diToi(X.left[0] || 'res', e.currentTarget)}>
            {(khac ? U('gxTestUse', 'Theo bài kiểm tra: {muc}', { muc: X.S.tested }) : U('gxTestGo', 'Dùng mức này, đi tiếp')) + ' '}
            <Icon ve="next" s={16} />
          </button>
          {khac ? (
            <button type="button" className="btn b-o" data-gf="now" data-gv={cu} onClick={(e) => traLoi('now', cu, e.currentTarget)}>
              {U('gxTestKeep', 'Giữ mức tôi chọn: {tu}', { tu: cu })}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
function CauTrinhDo({ X }: { X: TrangThai }) {
  if (X.testing) return <BaiKiemTra />;
  const n = K().de.soCau(X.ex),
    coDe = A.goalState!.testOn() && n > 0,
    daLam = X.S.nowMode === 'test' && !!X.S.tested,
    bac = (m: string) => X.LD.findIndex((l) => l[0] === m) /* mức bằng hay cao hơn mục tiêu thì không chào, như form trong tài khoản */,
    phut = (G().test || {}).minutes || 5;
  return (
    <>
      {daLam && X.f.score ? <KetQuaKiemTra X={X} /> : null}
      {coDe ? (
        <>
          <button
            type="button"
            className={'gx-test' + (daLam ? '' : ' rec')}
            data-gftest=""
            onClick={(e) => {
              if (K().de.moi(X.ex)) K().datBuoc('now');
              veLai(e.currentTarget);
            }}
          >
            <span className="gx-test-ic flex-none w-11 h-11 rounded-12 bg-card grid place-items-center text-redI">
              <Icon ve="test" s={22} />
            </span>
            <span>
              <b>{daLam ? U('gfRetest', 'Làm đề khác') : U('gxTestT', 'Làm bài {n} câu, khoảng {phut} phút', { n, phut })}</b>
              <small>
                {daLam
                  ? U('gxTestDone', 'Đề mới khác đề vừa làm.', { s: X.f.score || '' })
                  : U('gxTestS', 'Mất thêm khoảng {phut} phút, nhưng app chọn được chặng bắt đầu sát với bạn hơn.', { phut })}
              </small>
            </span>
            <Icon ve="next" s={18} />
          </button>
          <p className="text-14 text-mute mx-0 mt-4.5 mb-2.5 font-semibold">{U('gxOr', 'Hoặc bạn tự chọn')}</p>
        </>
      ) : null}
      <LuaChonTo k="now" ds={X.LD.filter((l) => !X.goal || bac(X.goal) < 0 || bac(l[0]) < bac(X.goal)).map((l): LuaChon => [l[0], l[1]])} nay={X.now} />
      {daLam ? <p className="text-[14.5px] text-mute mx-0 mt-3.5 mb-0">{U('gfTestHint', 'Bài này chưa kiểm tra Nghe, Nói, Viết.')}</p> : null}
    </>
  );
}
function MotCau({ X }: { X: TrangThai }): [string, ReactNode] {
  switch (X.step) {
    case 'exam':
      return [!X.ex && X.f.unsure ? U('gfWhyQ', 'Bạn cần chứng chỉ để làm gì?') : U('gExamQ', 'Bạn thi gì?'), <CauKyThi X={X} />];
    case 'goal':
      return [U('gxGoalQ', 'Bạn cần đạt mức nào?'), <LuaChonTo k="goal" ds={X.GL.map((x): LuaChon => [x[0], x[0], x[1]])} nay={X.goal} />];
    case 'when':
      return [U('gfWhenQ', 'Khi nào bạn thi?'), <CauNgayThi X={X} />];
    case 'now':
      return [U('gfNowQ', 'Hiện bạn đang ở trình độ nào?'), <CauTrinhDo X={X} />];
    default:
      return [U('gfHpdQ2', 'Mỗi ngày bạn học được bao lâu?'), <LuaChonTo k="hpd" ds={K().gio()} nay={X.hpd} />];
  }
}

/* Thẻ lộ trình ở cột phải (anh gửi mẫu 31/12/2026, docs/10 mục 78): thẻ trắng, số chặng trong vòng tròn hồng đậm dần nối nét đứt, mỗi chặng một ô viền mảnh, ghi chú thành một ô ở cuối.
   Màu: --lt đặt theo thứ tự chặng (.lt-the ở app.css), gốc là DISPLAY.tvMau.loTrinh */
type ChangHien = { k: string; ten: string; phu?: string; lau?: string; mock?: boolean };
function TheLoTrinh({ ten, nhan, L, ghi, mo }: { ten: string; nhan?: string; L: ChangHien[]; ghi: string; mo?: boolean }) {
  return (
    <div className="gx-pv lt-the bg-card rounded-22 border border-line [box-shadow:var(--shadow)] p-[clamp(18px,2vw,26px)] flex flex-col gap-4">
      <div className="flex items-center gap-2.5 flex-wrap">
        <span className="lt-ic flex-none inline-flex">
          <Icon ve="map" s={26} />
        </span>
        <h2 className="m-0 flex-1 min-w-0 text-20 font-bold leading-[1.3] text-ink">{ten}</h2>
        {nhan ? <span className="lt-nhan flex-none rounded-full px-3 py-1 text-14 font-semibold whitespace-nowrap">{nhan}</span> : null}
      </div>
      <ol className="lt-ds [list-style:none] m-0 p-0 flex flex-col gap-3" aria-hidden={mo || undefined}>
        {L.map((c, i) => (
          <li key={c.k} className={'lt-c relative grid grid-cols-[38px_minmax(0,1fr)] gap-x-4 items-center' + (mo ? ' opacity-55' : '')}>
            <i className="lt-so relative z-1 w-9.5 h-9.5 rounded-full grid place-items-center text-white not-italic text-19 font-bold leading-none">{c.mock ? <Icon ve="timer" s={18} /> : i + 1}</i>
            <div className="lt-o rounded-14 border border-line bg-card px-4.5 py-3 min-w-0 flex items-center justify-between gap-3">
              <span className="min-w-0 flex flex-col gap-0.5">
                <b className="text-17 font-bold leading-[1.35] text-ink">{c.ten}</b>
                {c.phu ? <small className="text-14 leading-[1.4] text-mute">{c.phu}</small> : null}
              </span>
              {c.lau ? <span className="flex-none text-14 font-semibold text-ink2 whitespace-nowrap">{c.lau}</span> : null}
            </div>
          </li>
        ))}
      </ol>
      <p className="lt-ghi m-0 flex items-start gap-2.5 rounded-12 border border-line bg-soft2 px-4 py-3 text-15 leading-[1.5]">
        <span className="flex-none inline-flex mt-0.5">
          <Icon ve="info" s={18} />
        </span>
        <span>{ghi}</span>
      </p>
    </div>
  );
}
/* Dòng phụ của một chặng theo mức chặng đó tới */
const phuChang = (id: string) => {
  const den = String((A.findCourse(id) || { target: '' }).target || '');
  if (den === 'A2') return U('gxLegA2', 'Chặng nền tảng cơ bản');
  if (den === 'B1') return U('gxLegB1', 'Mục tiêu đạt chuẩn B1');
  if (den === 'B2') return U('gxLegB2', 'Nâng cao lên B2');
  return den ? U('gxLegKhac', 'Mục tiêu đạt {dau}', { dau: den }) : '';
};
/* Cột phải (máy tính): lộ trình hình thành dần theo câu trả lời */
function LoTrinhDan({ X }: { X: TrangThai }) {
  if (!X.ex)
    return (
      <TheLoTrinh
        mo
        ten={U('gxPvT', 'Lộ trình của bạn sẽ hiện ở đây')}
        L={[
          { k: '1', ten: U('gxSkLeg', 'Chặng ? → ?'), lau: '? ' + U('gfWeeks', 'tháng') },
          { k: '2', ten: U('gxSkLeg', 'Chặng ? → ?'), lau: '? ' + U('gfWeeks', 'tháng') },
          { k: 'mock', mock: true, ten: U('gfMockLeg', 'Luyện đề trước khi thi'), lau: '? ' + U('gfWeeks', 'tháng') },
        ]}
        ghi={U('gxPvS', 'Bạn trả lời đến đâu, các chặng, thời gian và học phí hiện ra đến đó.')}
      />
    );
  let duong = A.pathOf(X.ex).filter((id) => {
    const c = A.findCourse(id);
    return !!c && !c.altOf;
  });
  /* đầu ra B1: dừng ở chặng tới B1, không hiện B1 → B2 */
  const cuoi = X.goal ? duong.findIndex((id) => String(A.findCourse(id)!.target) === X.goal) : -1;
  if (cuoi >= 0) duong = duong.slice(0, cuoi + 1);
  let L: [string, number][] = duong.map((id) => [id, 0]),
    ghi = U('gxPvLv', 'Chặng bắt đầu tùy vào trình độ của bạn.');
  const R = X.goal && X.now ? K().tinh(X) : null;
  if (R && R.ok && R.courses.length && !R.cls) {
    const tong = R.ownW || R.weeks,
      SP = A.goalSplit(Object.assign({}, R, { weeks: tong })),
      tuan = (id: string) => (X.hpd ? (SP.find((x) => x.id === id) || { weeks: 0 }).weeks : 0);
    L = [...new Set(R.courses.map((c) => c.id))].map((id) => [id, tuan(id)]);
    if (tuan('mock')) L.push(['mock', tuan('mock')]);
    ghi = X.hpd
      ? U('gxPvWk', 'Tổng cộng khoảng {tuan} nếu bạn học {gio} mỗi ngày.', { tuan: A.lauR(R), gio: K().tenGio(X.hpd) })
      : U('gxPvHpd', 'Thời gian sẽ hiện khi bạn chọn giờ học mỗi ngày.');
  }
  const so = L.filter(([id]) => id !== 'mock').length;
  return (
    <TheLoTrinh
      ten={U('gfResT', 'Lộ trình {kythi} {dau} của bạn', { kythi: X.ex, dau: X.goal || '' }).replace(/ {2,}/g, ' ')}
      nhan={U('gxLegN', '{so} chặng học', { so })}
      L={L.map(([id, w]): ChangHien => {
        const lau = w ? U('gfLegW', 'khoảng {tuan}', { tuan: A.lauTx(w, 'con') }) : '';
        if (id === 'mock') return { k: id, mock: true, ten: U('gfMockLeg', 'Luyện đề trước khi thi'), phu: U('gxLegMock', 'Làm quen đề và canh giờ'), lau };
        /* "B1 → B2 cấp tốc": tốc độ xuống dòng phụ để tên chặng luôn gọn một dòng */
        const t = K().chang(id),
          [, chang, nhip] = /^(\S+ → \S+)\s+(.+)$/.exec(t) || ['', t, ''];
        return { k: id, ten: U('gfLeg', 'Chặng {ten}', { ten: chang }), phu: [phuChang(id), nhip].filter(Boolean).join(', '), lau };
      })}
      ghi={ghi}
    />
  );
}

/* thoát tư vấn: câu trả lời vẫn giữ, trang chủ có nút Xem tiếp */
const Thoat = () => (
  <a className="btn btn-sm b-link gx-exit inline-flex items-center gap-1.5 mr-0 -ml-2 mt-0 mb-2 text-ink2 font-semibold" href="#/" aria-label={U('gxExit', 'Về trang chủ')}>
    <Icon ve="x" s={14} />
    <span>{' ' + U('gxExit', 'Về trang chủ')}</span>
  </a>
);
const NutBuoc = ({ b, i }: { b: string; i: number }) => (
  <button type="button" className="on" data-gxstep={b} aria-label={U('gxProgGo', 'Về câu {i}', { i: i + 1 })} onClick={(e) => diToi(b, e.currentTarget)} />
);
function HoiLoTrinh() {
  useDuLieu();
  useLayoutEffect(() => {
    const nay = K().nay().step,
      lui = () => {
        const k = history.state && history.state.gx;
        if (!k) return;
        K().de.luu(null);
        K().datBuoc(k);
        A.rerenderView();
      };
    try {
      if (!history.state || history.state.gx !== nay) history.replaceState(Object.assign({}, history.state, { gx: nay }), '');
    } catch (e) {
      /* trình duyệt chặn: thôi */
    }
    addEventListener('popstate', lui);
    return () => removeEventListener('popstate', lui);
  }, []);
  const X = K().nay(),
    BUOC = X.steps;
  if (X.step === 'res')
    return (
      <>
        <Html h={A.earlyBanner()} />
        <div className="gx-top">
          <Thoat />
          <DaChon X={X} bam={diToi} />
        </div>
        <KetQuaKhach X={X} toi={diToi} />
      </>
    );
  const i = BUOC.indexOf(X.step),
    dau = i === 0 && !X.f.unsure && !X.ex,
    [hoi, than] = MotCau({ X }),
    lui = i > 0 && !X.testing,
    tien = X.done && !X.testing;
  return (
    <>
      <Html h={A.earlyBanner()} />
      <div className="gx-ask grid grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] gap-[clamp(24px,4vw,56px)] [align-items:start] pt-[clamp(8px,2vw,24px)] max-900:grid-cols-[1fr]">
        <section className="gx-qcol min-w-0 max-w-[620px]" aria-live="polite">
          <Thoat />
          <div
            className="gx-steps flex gap-1.5 mx-0 mt-0 mb-3.5 [&_button:focus-visible]:[outline:2px_solid_var(--red)] [&_button:focus-visible]:[outline-offset:3px]"
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={BUOC.length}
            aria-valuenow={i + 1}
            aria-label={U('gxProg', 'Câu {i} trên {n}', { i: i + 1, n: BUOC.length })}
          >
            {BUOC.map((b, j) => (j < i && !X.testing ? <NutBuoc key={b} b={b} i={j} /> : <i key={b} className={j <= i ? 'on' : ''} />))}
          </div>
          <DaChon X={X} nay={X.step} bam={diToi} />
          {X.testing ? null : (
            <>
              <div className="gx-askbe flex items-center gap-2.5 mx-0 mt-0 mb-2.5">
                <Hinh mood={i === BUOC.length - 1 ? 'yay' : 'think'} s={40} />
                <p>
                  <TenBe />
                  {': ' + U('gxBe_' + X.step, LOI[X.step] || '')}
                </p>
              </div>
              <div className="gx-eb">{dau ? U('gxQ1Eb', 'Khoảng 1 phút, không cần tài khoản') : U('gxQEb', 'Câu {i}/{n}', { i: i + 1, n: BUOC.length })}</div>
              <h1 className="text-[length:clamp(24px,2.6vw,34px)] leading-[1.2] tracking-[-.02em] mx-0 mt-0.5 mb-5">{hoi}</h1>
            </>
          )}
          {than}
          {lui || tien ? (
            <div className="flex justify-between gap-2.5 mt-4.5">
              {lui ? (
                <button type="button" className="btn btn-sm b-o" data-gxstep={BUOC[i - 1]} onClick={(e) => diToi(BUOC[i - 1], e.currentTarget)}>
                  <Icon ve="prev" s={14} />
                  {' ' + U('gfPrev', 'Câu trước')}
                </button>
              ) : null}
              {tien ? (
                <button type="button" className="btn btn-sm b-o" data-gxstep="res" onClick={(e) => diToi('res', e.currentTarget)}>
                  {U('gxSeeRes', 'Xem lộ trình') + ' '}
                  <Icon ve="next" s={14} />
                </button>
              ) : null}
            </div>
          ) : null}
          {dau ? (
            <p className="gx-dau text-[14.5px] text-mute mx-0 mt-3.5 mb-0">
              {U('gxSkip', 'Muốn xem trước?') + ' '}
              <a href={A.url.courses()}>{U('gxSkipFee', 'Xem học phí')}</a>
            </p>
          ) : null}
        </section>
        <aside className="gx-pcol sticky top-[var(--dinh,84px)] max-900:hidden">
          <LoTrinhDan X={X} />
        </aside>
      </div>
    </>
  );
}
/* Chọn một thẻ tốc độ ở kết quả: thẻ có đầu vào riêng thì hỏi lại dưới thẻ, kéo câu hỏi vào tầm mắt */
export function chonTocDo(X: TrangThai, id: string, nut: Element) {
  if (!A.goalState!.pacePick(A.goalState!.get(), X.R!, id))
    setTimeout(() => {
      const o = document.querySelector('.gl-pask');
      if (o && o.getBoundingClientRect().bottom > innerHeight - 90) o.scrollIntoView({ block: 'center', behavior: muot() });
    }, 60);
  veLai(nut);
}

/* 'ask' = #/tu-van; không có = #/ (Trang chủ khách, màn mở đầu) */
dangKy('guestFind', (che) => ({
  title: U('gfTitle', 'Tư vấn lộ trình'),
  edit: () => '#/chu-giao-dien',
  than: che === 'ask' ? <HoiLoTrinh /> : <TrangKhach />,
}));
