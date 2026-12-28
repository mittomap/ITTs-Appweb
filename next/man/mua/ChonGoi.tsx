import { useState, type ReactNode } from 'react';
import { A, chu, type GoiCo } from '../nen/app';
import { Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { G, ThanhKeo } from '../tu-van/chung';
import { DongKhoa, gach, KhongHoan, T14, T18 } from './chung';
import type { Bam } from './ThanhToan';
import type { Don, Dong, Goi, MayDon } from './kieu';

/* Một lựa chọn: ô tròn hay ô vuông, tên, dòng phụ, giá */
function O(p: {
  ten: string;
  id: string;
  name: string;
  sub?: ReactNode;
  gia?: ReactNode;
  on: boolean;
  tat?: boolean;
  best?: boolean;
  tam?: unknown;
  vuong?: boolean;
  chon: (on: boolean, nut: Element) => void;
}) {
  return (
    <label className={'sh-opt' + (p.on ? ' on' : '') + (p.tat ? ' owned' : '')}>
      <input
        type={p.vuong ? 'checkbox' : 'radio'}
        name={p.ten}
        value={p.id}
        checked={p.on}
        disabled={!!p.tat}
        onChange={(e) => p.chon(e.currentTarget.checked, e.currentTarget)}
      />
      <span className="sh-tx">
        <b>
          {p.name}
          {p.best ? <Html h={A.bestMark()} /> : null}
          <Html h={A.tamMark(p.tam)} />
        </b>
        {p.sub ? <small>{p.sub}</small> : null}
      </span>
      {p.gia != null ? <span className="sh-price">{p.gia}</span> : null}
    </label>
  );
}
const gia = (x: Dong) => (
  <>
    {x.full ? gach(x.full) : null}
    {A.money(x.price)}
  </>
);

/* Bán theo tháng: thanh trượt 1..mMax dùng chung với trang chọn lộ trình và hộp Mua thêm (anh 22/12/2026) */
function TheoThang({ M, bam }: { M: MayDon; bam: Bam }) {
  const m0 = M.S.items[0],
    k = A.findCourse(m0.cid)!,
    n = +m0.plan.slice(3),
    dong = (m: number) => A.mua.dong(k.id, 'mo:' + m),
    giaThang = (m: number) => (dong(m) || A.monthPlan(m, k.exam)!).price,
    kem = A.mentorMode(M.S.mentor || '') === 'month' /* App kèm Mentor: chỉ có các mốc bán kèm */,
    mocKem = kem ? A.comboMarks(A.GOAL, k.exam) : [],
    moc = mocKem.length ? mocKem : Array.from({ length: A.goalMonthMax(A.GOAL) }, (_, i) => i + 1),
    N = A.moNeed(k.exam),
    cau = A.moFit(n, N),
    L = dong(n),
    xa = M.acc.items
      .filter((x) => A.packSame((A.findCourse(x.cid) || { exam: '' }).exam, k.exam))
      .sort((x, y) => (+(y.end || 0) || 0) - (+(x.end || 0) || 0))[0];
  return (
    <section className="stack">
      <div>
        <h2 style={T18}>{A.packTitle(k.exam)}</h2>
        <p className="muted" style={T14}>
          {A.packNote(k.exam) +
            (xa
              ? xa.left > 0
                ? ` Đang có đến ${A.fmtDate(xa.end!)}, số tháng bạn mua được cộng thêm sau ngày này.`
                : ` Đã hết hạn từ ${A.fmtDate(xa.end!)}, gói mới tính từ hôm nay.`
              : A.openNote(k.exam)
                ? ' ' + A.openNote(k.exam)
                : '')}
        </p>
      </div>
      <div className="sh-mo">
        <ThanhKeo
          key={moc.length}
          q="cos"
          moc={moc}
          nay={n}
          chu={(m) => m + ' tháng · ' + A.money(giaThang(m))}
          nhan="Số tháng"
          vach={mocKem.length ? moc.map((m): [number, string] => [m, m === moc[moc.length - 1] ? m + ' tháng' : String(m)]) : A.moMarks(moc)}
          tha={(m) => bam(() => M.goi('mo:' + m))}
        />
        <p className="sh-mo-i">{L && L.early ? <span className="tag t-red">{`${A.early().label} −${A.early().moPct}%`}</span> : null}</p>
        <p className="sh-mo-fit">{cau || <Html h={A.moTierH(k.exam)} />}</p>
        {mocKem.length ? <p className="sh-note">{A.uiTx('mtKemMoc', { ds: moc.join(', ') })}</p> : <Html h={A.campLine(n, k.exam, giaThang, 'cos', '', false, (N || { gm: 0 }).gm)} />}
      </div>
      {A.canUp(k.exam) && cau /* chưa tư vấn thì câu dưới thanh trượt đã có lối này */ ? (
        <p className="sh-note">
          {chu('shopGoalUp', 'Bạn muốn học lên mức cao hơn?')}{' '}
          <a href={A.url.goal(k.exam)}>{A.auth && A.auth.guest ? chu('gNavFind', 'Tư vấn lộ trình') : chu('shopGoalLink', 'Tư vấn đạt mục tiêu')}</a>
        </p>
      ) : null}
      <KhongHoan />
    </section>
  );
}

/* Một khóa: suất tài trợ, gói tháng, hoặc Khóa lẻ / Trọn bộ (khi admin tắt bán theo tháng) */
function MotKhoa({ M, bam }: { M: MayDon; bam: Bam }) {
  const m0 = M.S.items[0],
    k = A.findCourse(m0.cid)!,
    it = M.acc.items.find((x) => x.cid === k.id),
    bo = it && it.bundle,
    unit: (GoiCo & { title?: string }) | undefined = bo ? A.units().find((u) => A.packSame(u.bundle, bo)) : it,
    PL = A.mua.goi(k);
  if (!/^mo:\d+$/.test(m0.plan) && !PL.some((p) => p.id === m0.plan) && PL[0]) m0.plan = PL[0].id;
  const dong = (p: Goi) => {
    const L = A.mua.dong(k.id, p.id);
    if (!L) return null;
    const ten = p.afi ? p.name : bo || (it && !p.bundle) ? `Gia hạn ${p.months} tháng` : p.bundle && L.upgrade ? 'Nâng lên ' + L.name : L.name,
      sub = p.afi ? p.sub : p.bundle && L.upgrade ? L.sub : !p.bundle && bo ? 'Cộng cho cả ' + unit!.title : <Html h={A.priceSub(p, k.exam)} />;
    return (
      <O
        key={p.id}
        ten="co-plan"
        id={p.id}
        name={ten}
        sub={sub}
        gia={gia(L)}
        best={!p.afi && p.best}
        on={!!p.afi || m0.plan === p.id}
        chon={(_, nut) => bam(() => M.goi(p.id), nut)}
      />
    );
  };
  if (/^afi:/.test(m0.plan)) {
    const P1 = A.planOf(m0.plan, k.exam);
    return (
      <section className="stack">
        <h2 style={T18}>{P1 && P1.bundle ? A.afi!.tx('ltName', { kythi: k.exam }) : A.courseName(k)}</h2>
        <div className="sh-list">{PL.filter((p) => p.afi).map(dong)}</div>
        {A.monthsOn() ? (
          <a className="btn b-link" href={A.url.goal(k.exam)}>
            Xem gói khác
          </a>
        ) : (
          <details className="co-more">
            <summary>Xem gói khác</summary>
            <div className="sh-list" style={{ marginTop: 10 }}>
              {PL.filter((p) => !p.afi).map(dong)}
            </div>
          </details>
        )}
        <KhongHoan />
      </section>
    );
  }
  if (/^mo:/.test(m0.plan)) return <TheoThang M={M} bam={bam} />;
  const le = PL.filter((p) => !p.bundle),
    tron = PL.filter((p) => p.bundle),
    doi = (A.UI_TEXT || {}).swapNote,
    /* Đang chọn Trọn bộ (vd. bấm từ thẻ nâng cấp): nhóm Cả lộ trình lên trước để gói đã chọn nằm ngay màn đầu, tiêu đề nói đúng việc nâng cấp */
    pTron = tron.find((p) => p.id === m0.plan),
    tu = pTron ? A.bundleQuote(pTron, k.exam).from : [],
    nang = tu.length > 0,
    g1 = (
      <div key="le" style={{ display: 'contents' }}>
        {tron.length ? <div className="eyebrow co-q">{bo ? '' : nang ? 'Hoặc chỉ mua ' + A.courseName(k) : 'Chỉ khóa này'}</div> : null}
        <div className="sh-list">{le.map(dong)}</div>
      </div>
    ),
    g2 = tron.length ? (
      <div key="tron" style={{ display: 'contents' }}>
        <div className="eyebrow co-q">{`Cả lộ trình ${k.exam} · ${A.pathOf(k.exam).length} khóa`}</div>
        <Html h={A.bundleInc(k.exam, tron[0])} />
        <div className="sh-list">{tron.map(dong)}</div>
      </div>
    ) : null;
  return (
    <section className="stack">
      <div>
        <h2 style={T18}>
          {bo
            ? 'Gia hạn ' + unit!.title
            : nang
              ? 'Nâng lên Trọn bộ ' + k.exam
              : (it ? 'Gia hạn ' : '') + A.courseName(k) + (!it && tron.length ? ' hoặc Trọn bộ ' + k.exam : '')}
        </h2>
        <p className="muted" style={T14}>
          {nang
            ? `Bạn đã có ${tu.map((x) => x.short).join(', ')}. Nếu lên Trọn bộ, bạn học được cả lộ trình với cùng một thời hạn.`
            : unit
              ? unit.wait
                ? `Hạn ${A.endTx(unit)}, gói mới cộng thêm vào thời hạn đang có.`
                : unit.left > 0
                  ? `Đang có đến ${A.fmtDate(unit.end!)}, gói mới được cộng thêm sau ngày này.`
                  : `Đã hết hạn từ ${A.fmtDate(unit.end!)}, gói mới tính từ hôm nay.`
              : `${k.targetName} · ${k.sessions} bài · ${A.termNote(k.exam)}`}
        </p>
      </div>
      {pTron ? [g2, g1] : [g1, g2]}
      {!it && doi !== '' ? <p className="sh-note">{doi || 'Học phí không hoàn lại.'}</p> : <KhongHoan />}
    </section>
  );
}

/* Thêm Mentor hoặc chấm bài: cùng thanh chọn, thanh trượt với hộp Mua thêm (ban.js) */
function ThemMentor({ M, D, bam }: { M: MayDon; D: Don; bam: Bam }) {
  const S = M.S,
    [mo] = useState(!S.items.length || !!S.mentor || !!S.grade) /* lúc mở trang; sau đó học viên tự mở, gập */,
    combo = D.lines.some((x) => x.mentorMonths),
    mid = A.mentorId(S.mentor, S.qty),
    app = D.lines.find((x) => x.k === 'app' && (x.months || 0) > 0),
    tran = app ? 0 : A.mentorCap() /* mua thêm: Mentor không dài hơn hạn app đang có */,
    DS = A.mentorModes().filter((m) => m[0] !== 'month' || app || tran > 0),
    dang = mid ? A.mentorMode(mid) : '',
    mk = DS.some((m) => m[0] === S.mmode) ? S.mmode! : dang || (DS[0] || [''])[0],
    kem = app && mk === 'month' ? A.mentorKem((A.findCourse(app.cid || '') || { exam: '' }).exam, app.months || 1) : undefined,
    nay = kem || (mk ? (dang === mk ? A.mentorPk(mid) : A.mentorPk(A.mentorIdOf(mk, (S.mqn || {})[mk] || 1))) : undefined),
    khoa = combo && mk !== 'day' /* gói Trọn bộ + Mentor đã có Mentor theo tháng */,
    chon = nay && dang === mk && !khoa ? nay.id : '',
    ghi = kem && kem.doi ? ' ' + A.uiTx('mtKemDoi', { thang: kem.doi }) : '',
    khac = dang && dang !== mk && !combo,
    /* chỉ học TOEIC thì không mời gói chấm Viết, Nói */
    C = S.grade || S.items.length || A.comboFit() ? (A.MENTOR || []).find((m) => m.id === 'combo') : undefined,
    T = nay && !khoa && !kem ? A.mentorThanh(mk, tran) : null;
  return (
    <details className="co-more" open={mo || undefined}>
      <summary>
        {S.items.length ? 'Thêm Mentor hoặc chấm bài' : 'Mentor và chấm bài'} <small>{S.items.length ? 'không bắt buộc' : ''}</small>
      </summary>
      <div className="stack" style={{ marginTop: 10 }}>
        <p className="muted" style={T14}>
          {'Mentor trả lời câu hỏi, chữa bài Viết và Nói cho bạn. ' +
            A.uiTx('coMentTurn', {
              n: +((A.MENTOR_ROOM as { turnMins?: number }) || {}).turnMins! || 5,
            })}{' '}
          <Html h={A.addonTipBtn ? A.addonTipBtn('') : ''} />
        </p>
        {DS.length > 1 ? (
          <div className="sh-seg" role="radiogroup" aria-label={chu('mtHow', 'Cách mua Mentor')}>
            {DS.map((m) => (
              <button
                key={m[0]}
                type="button"
                role="radio"
                data-commode={m[0]}
                aria-checked={m[0] === mk}
                onClick={(e) => bam(() => M.cachMentor(m[0]), e.currentTarget)}
              >
                {dang === m[0] && m[0] !== mk ? (
                  <i role="img" title="đang chọn" aria-label="đang chọn">
                    <Icon ve="check" s={14} />
                  </i>
                ) : null}
                {m[1]}
              </button>
            ))}
          </div>
        ) : null}
        <div className="sh-list">
          <O ten="co-mentor" id="" name="Không thêm Mentor" on={!chon && !khac} chon={(_, nut) => bam(() => M.mentor(''), nut)} />
          {nay ? (
            <O
              ten="co-mentor"
              id={nay.id}
              name={nay.name}
              tam={nay}
              sub={khoa ? 'Đã có Mentor trong gói Trọn bộ + Mentor' : nay.sub + ghi}
              gia={
                <>
                  {kem && kem.was ? gach(kem.was) : null}
                  {A.money(nay.price)}
                </>
              }
              tat={khoa}
              on={chon === nay.id}
              chon={(_, nut) => bam(() => M.mentor(nay.id), nut)}
            />
          ) : null}
          {T ? (
            <div className="sh-mo mt-sl">
              <ThanhKeo
                key={mk}
                q="coq"
                moc={T.moc}
                nay={Math.min(nay!.n, T.moc.length)}
                chu={T.chu}
                nhan={T.nhan}
                vach={T.vach}
                tha={(n) => bam(() => M.soMentor(mk, n))}
              />
            </div>
          ) : null}
        </div>
        {tran > 0 && mk === 'month' ? <p className="sh-note">{A.uiTx('mtCap', { n: tran })}</p> : null}
        {!app && tran === 0 ? <p className="sh-note">{A.uiTx('mtCap0')}</p> : null}
        {C ? (
          <div className="sh-list">
            <O vuong ten="co-grade" id="combo" name={C.name} sub={C.sub} gia={A.money(C.price)} on={!!S.grade} chon={(on, nut) => bam(() => M.cham(on), nut)} />
          </div>
        ) : null}
      </div>
    </details>
  );
}

function Module({ M, bam }: { M: MayDon; bam: Bam }) {
  return (
    <section className="stack">
      <div>
        <h2 style={T18}>Module</h2>
        <p className="muted" style={T14}>
          {(A.giftMods() ? `Bạn có ${A.giftMods()} module quà tặng: module đầu tiên giá 0đ. ` : '') +
            `Khi mua từ 2 module, bạn được giảm ${Math.round((A.MODULE_OFF || 0) * 100)}% tổng.` +
            (A.appActive() ? '' : ' ' + chu('coModWith', 'Bạn cần có khóa học còn hạn để dùng module, nên module được mua cùng khóa ở trên.'))}
        </p>
      </div>
      <div className="sh-list">
        {A.modBan().map((m) => {
          const co = A.modOwned(m.id),
            t = A.uiTx('modTipBtn', { ten: m.name });
          return (
            <div key={m.id} className="sh-optw">
              <O
                vuong
                ten="co-mod"
                id={m.id}
                name={m.name}
                sub={co ? 'Bạn đã sở hữu' : <Html h={A.modSub(m)} />}
                gia={co ? 'Đã có' : A.money(m.price)}
                tat={co}
                on={M.S.mods.includes(m.id)}
                chon={(on, nut) => bam(() => M.module(m.id, on), nut)}
              />
              <button type="button" className="tip-i" data-modtip={m.id} aria-haspopup="dialog" aria-label={t} title={t}>
                <Icon ve="info" s={20} />
              </button>
            </div>
          );
        })}
      </div>
      <Html h={A.modRuleBox()} />
    </section>
  );
}

export function ChonGoi({ M, D, bam }: { M: MayDon; D: Don; bam: Bam }) {
  const S = M.S,
    L = S.items;
  let khoa: ReactNode = null;
  if (L.length === 1) khoa = <MotKhoa M={M} bam={bam} />;
  else if (L.length > 1)
    khoa = (
      <section className="stack">
        <div>
          <h2 style={T18}>{L.length + ' khóa học'}</h2>
          <p className="muted" style={T14}>
            {'Chọn gói cho từng khóa. Mỗi khóa có thời hạn riêng, tính từ ngày mua.' +
              (L.some((x) => A.termByOpen((A.findCourse(x.cid) || { exam: '' }).exam)) ? ' Khóa đang mở dần thì tính từ ngày mở đủ bài.' : '')}
          </p>
        </div>
        <div className="co-items">
          {L.map((m) => (
            <DongKhoa key={m.cid} m={m} o="co" ds={L} doi={(goi, nut) => bam(() => M.goiKhoa(m.cid, goi), nut)} bo={(nut) => bam(() => M.boKhoa(m.cid), nut)} />
          ))}
        </div>
        <KhongHoan doi />
      </section>
    );
  /* Vào từ hộp Mua thêm với gói Mentor đã chọn: chỉ hiện gói đó, muốn đổi thì mở danh sách */
  if (S.gon && D.lines.length && !L.length && !S.mods.length && (S.mentor || S.grade))
    return (
      <section className="stack co-gon">
        <div className="row">
          <div>
            <h2 style={T18}>{D.lines.map((x) => x.name).join(', ')}</h2>
            <p className="muted" style={T14}>
              {D.lines
                .map((x) => x.sub || '')
                .filter(Boolean)
                .join(' · ')}
            </p>
          </div>
          <b>{A.money(D.total)}</b>
        </div>
        <p>
          <button type="button" className="btn btn-sm b-o" data-gonx="" onClick={(e) => bam(() => M.boGon(), e.currentTarget)}>
            {A.uiTx('coGonDoi')}
          </button>
        </p>
      </section>
    );
  return (
    <>
      {khoa}
      <ThemMentor M={M} D={D} bam={bam} />
      {M.showMods ? <Module M={M} bam={bam} /> : null}
      {M.errs.cart ? <p className="er-err">{M.errs.cart}</p> : null}
    </>
  );
}
