import { Fragment, type ReactNode } from 'react';
import { A, type Bai, type KhoaHoc } from '../nen/app';
import { Be, Icon, kieu } from '../nen/chung';
import { CayChang, Cham, DauMuc, nenBac, TrongTam } from './tranh';
import { Html } from '../nen/html';

/* Hàng một bài và phần thông tin của một chặng, trong trang khóa (MotKhoa.tsx). Quyền vào bài: A.sessionOpen, A.sessionUnlocked (src/js/views/pages.js) */
const t = A.uiTx,
  khach = () => !!(A.auth && A.auth.guest);
const phutCoDinh = (c?: KhoaHoc) => !!(c && +(c.mins || 0)); /* khóa ghi cố định thời lượng bài thì hàng bài không ghi số phút khác */

/* i: thứ tự trong S; moKhoa: bấm bài chưa tới lượt */
export function HangBai({ s, i, S, moKhoa }: { s: Bai; i: number; S: Bai[]; moKhoa: (i: number) => void }) {
  const cid = A.courseOfSession(s.id),
    c = A.findCourse(cid),
    nguon = A.nguonBai ? A.nguonBai(cid, s) : ''; /* nhãn OLMS / Demo cho đội kiểm nội dung (nguon.js) */
  const so = (
    <>
      {'Bài ' + s.no}
      {nguon ? (
        <>
          {' '}
          <Html h={nguon} />
        </>
      ) : null}
    </>
  );
  /* Bài chưa mở theo gói (khách, tài khoản chưa mua, khóa hết hạn): ổ khóa chung (login.js), bấm là sang đơn mua khóa */
  if (!A.sessionOpen(cid, s.id))
    return (
      <div className="sess-row relative">
        <div className="sess locked g-locked" {...{ [A.courseAccess(cid) === 'exp' ? 'data-shop' : 'data-checkout']: cid }} role="button" tabIndex={0}>
          <span className="pring locked">
            <span>
              <Icon ve="lock" s={16} />
            </span>
          </span>
          <div className="tx">
            <span className="k">{so}</span>
            <b>{s.title}</b>
            <Html h={A.guestLockLine(1, (c || { exam: '' }).exam)} />
          </div>
        </div>
      </div>
    );
  const st = A.sessionStats(s),
    mo = A.sessionUnlocked(i, S),
    tt = !mo ? 'locked' : st.pct >= A.pass() - 1e-9 ? 'passed' : st.done ? 'done' : st.started ? 'doing' : 'new',
    dung = st.acc == null ? '' : ` · đúng ${st.acc}%`; /* vòng tròn: % hoạt động đã làm, cùng số với màn học; % đúng ghi bằng chữ */
  const nhan: Record<string, ReactNode> = {
    locked: (
      <>
        <Icon ve="bulb" s={13} />
        {' ' + A.skipText('skipBadge', { prev: 'Bài ' + i })}
      </>
    ),
    passed: (
      <>
        <Icon ve="check" s={13} />
        {' Đã đạt' + dung}
      </>
    ),
    doing: 'Đang học' + dung,
    done: 'Đã học xong' + dung,
    new: 'Sẵn sàng',
  };
  /* học xong mà còn bài chưa nộp: nói ngay ở danh sách, không để dấu tích xanh che mất */
  const H = A.hw && mo && (st.done || st.doneN >= st.total) ? A.hw.nav(s) : null,
    nx = A.nextSession(cid),
    keTiep = mo && !st.done && !st.started && !!nx && nx.id === s.id; /* bài nên học tiếp: nhãn riêng để tìm thấy ngay trong danh sách dài */
  const ruot = (
    <>
      <span className={'pring ' + tt} style={kieu({ '--p': mo ? st.prog : 0 })}>
        <span>
          {!mo ? (
            <Icon ve="lock" s={16} />
          ) : tt === 'passed' || tt === 'done' || st.prog >= 100 ? (
            <Icon ve="check" s={18} />
          ) : (
            st.prog + '%'
          )}
        </span>
      </span>
      <div className="tx">
        <span className="k">
          {nguon ? so : null}
          {(nguon ? '' : 'Bài ' + s.no) + (phutCoDinh(c) ? '' : ` · khoảng ${A.sesOwnMins(s)} phút`) + ' · ' + (s.parts.length ? s.parts.length + ' phần' : st.total + ' hoạt động')}
        </span>
        {keTiep ? <span className="tag t-red sess-now ml-2 self-start">{t('sesNext')}</span> : null}
        <b>{s.title}</b>
        <small>
          {(s.focus || []).map((f, k) => (
            <Fragment key={k}>
              {k ? <br /> : null}
              <span className="fx">{f[0]}</span>
              {' ' + f[1]}
            </Fragment>
          ))}
        </small>
        <span className={'badge b-' + tt}>{nhan[tt]}</span>
        {H && H.left ? (
          <>
            {' '}
            <span className={`tag er-t-${H.c} sess-hw`}>{H.t}</span>
          </>
        ) : null}
      </div>
    </>
  );
  return (
    <div className="sess-row relative" data-tour-at="sessions">
      {mo ? (
        <a className={'sess ' + tt} href={A.url.lesson(s.id)}>
          {ruot}
        </a>
      ) : (
        <button
          className="sess locked"
          data-locked={i}
          aria-label={`Bài ${s.no}: ${s.title}. ${A.skipText('skipBadge', { prev: 'Bài ' + i })}. Bấm để mở`}
          onClick={() => moKhoa(i)}
        >
          {ruot}
        </button>
      )}
      <div className="sess-side absolute right-5 top-[50%] [transform:translateY(-50%)] flex flex-col items-stretch gap-2 w-37.5 max-640:top-auto max-640:bottom-3.5 max-640:[transform:none] max-640:left-5 max-640:right-5 max-640:w-auto max-640:flex-row max-640:items-center max-640:flex-wrap">
        {mo ? (
          <a className={`btn btn-sm ${tt === 'new' ? 'b-r' : 'b-o'}`} href={A.url.lesson(s.id)} tabIndex={-1}>
            {tt === 'new' ? 'Bắt đầu' : tt === 'passed' || tt === 'done' ? 'Ôn lại' : 'Học tiếp'}
          </a>
        ) : (
          <button className="btn btn-sm b-o" data-locked={i} tabIndex={-1} onClick={() => moKhoa(i)}>
            {A.skipText('skipBtn', { s: 'Bài ' + s.no })}
          </button>
        )}
        {A.notesBtns ? (
          <div className="flex flex-col gap-0.5 max-640:flex-row max-640:flex-1 max-640:justify-between">
            <Html h={A.notesBtns(s, 'sn-btn')} />
          </div>
        ) : null}
      </div>
    </div>
  );
}

/* Dòng Thời lượng: cùng phép tính với tư vấn (A.goalLegWeeks), theo số giờ mỗi ngày của người đang xem; lớp có giáo viên thì theo lịch lớp */
function ThoiLuong({ c }: { c: KhoaHoc }) {
  const lop = A.curClass(c);
  if (lop)
    return (
      <>
        <b>{t('durWkCls', { buoi: c.sessions, tuan: A.lauTx(Math.ceil(c.sessions / lop.lop)) })}</b>
        <span>{t('curClass', lop)}</span>
      </>
    );
  const h = A.myHpd(),
    gm = Math.round(h * 60),
    de = A.goalMockWeeks ? A.goalMockWeeks(c.id, h) : 0,
    buoi = A.HBM(c),
    bai = A.lessonMins(c),
    gio = gm % 60 ? (gm > 60 ? Math.floor(gm / 60) + ' giờ ' : '') + (gm % 60) + ' phút' : gm / 60 + ' giờ';
  return (
    <>
      <b>{t('durWk', { buoi: c.sessions, tuan: A.lauTx(A.goalLegWeeks(c.id, h), 'con') }) + (de ? ', ' + t('durMock', { tuan: A.lauTx(de, 'con') }) : '')}</b>
      <span>
        {t('durWkSub', { gio, ngay: +(A.GOAL.daysPerWeek || 0) || 6 }) + (bai <= buoi * 0.75 ? ' ' + t('durWkApp', { phut: bai, tong: buoi / 60 }) : '')}
      </span>
    </>
  );
}
const NHAN_LOAI: Record<string, [string, string]> = { test: ['t-red', 'Kiểm tra'], review: ['t-gray', 'Ôn & chữa'] };
/* Bài demo (tên bắt đầu bằng "Demo:") đứng tạm chỗ một bài của lộ trình: gắn nhãn riêng, nói rõ bài thật học gì */
const DEMO = /^Demo\s*:\s*/i;

/* Thông tin chi tiết một chặng (admin › Trang giới thiệu khóa: COURSE_INFO, SYLLABUS). du: đang xem đủ lộ trình bài */
export function ChiTietChang({ c, du, doiDu }: { c: KhoaHoc; du: boolean; doiDu: (nut: Element) => void }) {
  const I = A.COURSE_INFO[c.id];
  if (!I)
    return (
      <div className="card pad">
        <p className="muted">Thông tin chi tiết của chặng này đang được cập nhật.</p>
      </div>
    );
  const S1 = A.sessionsOf(c.id),
    bai = (no: string | number) => S1.find((s) => String(s.no) === String(no));
  /* bài lấy từ OLMS: tên theo bài học, một bài chỉ có một tên ở mọi trang */
  const S = (A.SYLLABUS[c.id] || []).map((x) => {
    const s = bai(x[0]);
    return s && s.src === 'olms' && s.title ? ([x[0], s.title, x[2], x[3]] as typeof x) : x;
  });
  /* Chia giai đoạn theo mốc kiểm tra thật trong lộ trình (A.curStages); thu gọn: trọn giai đoạn đầu, dài quá thì 9 bài */
  const chang = [...new Set(A.examStages(c.exam).map((x) => A.gocChang(x)))]; /* cây ở ô Học xong lớn theo thứ tự chặng, như bậc thang */
  const GD = A.curStages(S),
    nhieu = GD.length > 1,
    g1 = nhieu ? GD[0].items.length : 0,
    ds = du ? S : S.slice(0, g1 > 6 && g1 < 13 ? g1 : 9),
    hien = new Set(ds.map((x) => x[0]));
  /* Khóa mới mở vài bài: bài đã có bấm vào được, bài còn soạn thì mờ. Chưa mua: chỉ bài học thử bấm vào được */
  const mua = A.courseAccess(c.id) === 'on',
    moDuoc = new Set(S1.filter((x) => mua || A.sessionOpen(c.id, x.id)).map((x) => String(x.no))),
    dang = S1.length < S.length && moDuoc.size > 0 && moDuoc.size < S.length,
    nDemo = dang ? S1.filter((s) => moDuoc.has(String(s.no)) && DEMO.test(s.title || '')).length : 0;
  const luuY = dang
    ? t(nDemo ? (!mua && khach() ? 'sesDemoNote' : 'sesDemoNote2') : mua ? 'sesOpenNote' : khach() ? 'sesTryNote' : 'sesTryNote2', {
        n: moDuoc.size,
        tong: S.length,
        demo: nDemo,
        hoc: moDuoc.size - nDemo,
      })
    : 'Bạn nên học lần lượt từng bài học';
  const motBai = (x: (typeof S)[0], i: number) => {
    const mo = dang && moDuoc.has(String(x[0])),
      s = mo ? bai(x[0]) : undefined,
      khac = s && s.title && s.title !== x[1] ? s : null /* bài mẫu có tên khác lộ trình: ghi đúng tên sẽ thấy khi mở */,
      demo = !!khac && DEMO.test(khac.title),
      loai = NHAN_LOAI[x[3]],
      tenDemo = demo ? khac!.title.replace(DEMO, '') : '',
      sap = t('hzSoon');
    const ruot = (
      <>
        <span className="n">{x[0]}</span>
        <div>
          {mo ? (
            <span className="tag t-grn cd-mo">
              {t(demo ? 'sesDemoGo' : mua ? 'sesOpen' : 'sesTry')}
              <Icon ve="next" s={14} />
            </span>
          ) : dang ? (
            <span className="tag t-gray cd-mo">{sap.charAt(0).toUpperCase() + sap.slice(1)}</span>
          ) : null}
          {demo ? (
            <>
              <span className="tag t-blu">{t('sesDemoTag')}</span>{' '}
            </>
          ) : null}
          <b>{demo ? tenDemo.charAt(0).toUpperCase() + tenDemo.slice(1) : khac ? khac.title : x[1]}</b>
          {loai ? (
            <>
              {' '}
              <span className={'tag ' + loai[0]}>{loai[1]}</span>
            </>
          ) : null}
          <small>{demo ? t('sesDemoSub', { ten: x[1] }) : khac ? khac.sub || '' : x[2]}</small>
        </div>
      </>
    );
    const cls = `cd-ses${x[3] !== 'learn' ? ' ' + x[3] : ''}${dang && !mo ? ' cho' : ''}`;
    return dang ? (
      <a key={i} className={cls} href={`#/khoa-hoc/${c.id}/buoi-${x[0]}`}>
        {ruot}
      </a>
    ) : (
      <div key={i} className={cls}>
        {ruot}
      </div>
    );
  };
  return (
    <>
      <section className="cd-facts grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-3">
        <div className="bg-bluT">
          <Cham ve="clock" mau="trang" />
          <small>Thời lượng</small>
          <ThoiLuong c={c} />
        </div>
        <div className="bg-purT">
          <Cham ve="flag" mau="trang" />
          <small>Đầu vào → đầu ra</small>
          <b>{`${I.from} → ${I.to}`}</b>
          <span>{`${c.targetName} · ${c.band}`}</span>
        </div>
        <div className="bg-ambT">
          <Cham ve="book" mau="trang" />
          <small>Học liệu</small>
          <b>{I.booksHead || 'Sách gốc và tài liệu của trung tâm'}</b>
          <span>{I.books}</span>
        </div>
      </section>
      <div className="luoi grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))]">
        <section className="card pad">
          <DauMuc ve="user" mau="troi">
            Chặng này dành cho ai
          </DauMuc>
          <p className="mb-5">{I.who}</p>
          <DauMuc ve="layers" mau="tim">
            Trọng tâm đào tạo
          </DauMuc>
          <TrongTam ds={I.focus || []} />
        </section>
        <section className="relative overflow-hidden rounded-16 bg-grnT p-5 flex flex-col">
          <DauMuc ve="award" mau="trang">
            Học xong, bạn có thể
          </DauMuc>
          <ul className="cd-ul ok [list-style:none] m-0 p-0 flex flex-col gap-2.5 text-15 text-ink">
            {(I.can || []).map((f, i) => (
              <li key={i} className="flex gap-2.5 items-start">
                <span className="flex-none grid place-items-center w-6 h-6 rounded-full bg-card">
                  <Icon ve="check" s={14} />
                </span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <span className="mt-auto pt-4 self-end flex items-end gap-1" aria-hidden="true">
            <span className="w-14 h-15">
              <CayChang i={Math.max(0, chang.indexOf(A.gocChang(c)))} n={chang.length} />
            </span>
            <Be mood="cheer" s={72} />
          </span>
        </section>
      </div>
      <section className="card pad">
        <DauMuc ve="test" mau="vang">
          Kiểm tra và đánh giá
        </DauMuc>
        <div className="cd-checks grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-2.5 [&_span]:text-14">
          {(I.checks || []).map((x, i) => (
            <div key={i} className={nenBac(i)}>
              <b>{x[0]}</b>
              <span>{x[1]}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 flex gap-2 items-start text-ink2 text-15 [&_svg]:text-amb [&_svg]:flex-none [&_svg]:mt-0.5">
          <Icon ve="bulb" s={16} />
          {' ' + I.next}
        </p>
      </section>
      {S.length ? (
        <section className="card pad">
          <div className="row">
            <h3 className="cd-h" style={{ margin: 0 }}>{`Lộ trình ${S.length} ${A.sesW(c)}`}</h3>
            <Html h={A.curCmp(c.id)} />
            <span className="muted" style={{ fontSize: 13 }}>
              {luuY}
            </span>
          </div>
          <div className="flex flex-col gap-3 mx-0 my-3">
            {(nhieu ? GD : [{ items: S, test: '' }]).map((g, i) => {
              const W = g.items.filter((x) => hien.has(x[0]));
              return W.length ? (
                <div key={i} className={'grid grid-cols-[1fr] gap-1.5 [&>div]:flex [&>div]:flex-col [&>div]:gap-1.5' + (nhieu ? '' : ' flat')}>
                  {nhieu ? (
                    <div className="cd-wk text-12 text-mute flex flex-col gap-0.5 p-0 normal-case font-normal [&_small]:text-12 [&_small]:text-mute">
                      <b>{`Giai đoạn ${i + 1} · ${A.curClass(c) ? 'Buổi' : 'Bài'} ${g.items[0][0]}–${g.items[g.items.length - 1][0]}`}</b>
                      {g.test ? <small>{'Mốc cuối giai đoạn: ' + g.test}</small> : null}
                    </div>
                  ) : null}
                  <div>{W.map(motBai)}</div>
                </div>
              ) : null;
            })}
          </div>
          {S.length > ds.length || du ? (
            <button className="btn b-o btn-sm" data-allses="" style={{ alignSelf: 'center' }} onClick={(e) => doiDu(e.currentTarget)}>
              {du ? 'Thu gọn' : `Xem đủ ${S.length} ${A.sesW(c)}`}
            </button>
          ) : null}
        </section>
      ) : null}
    </>
  );
}
