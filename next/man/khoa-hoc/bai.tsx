import { useState, type ReactNode } from 'react';
import { A, type Bai, type DongLoTrinh, type KhoaHoc } from '../nen/app';
import { Icon, kieu } from '../nen/chung';
import { Html } from '../nen/html';

/* Các phần của một chương trình (chặng + tốc độ) trong trang khóa (MotKhoa.tsx): bốn ô thông tin, danh sách bài ở cột phải, phần kể kỹ về chặng.
   Quyền vào bài: A.sessionOpen, A.sessionUnlocked (src/js/views/pages.js). Chữ: admin › Chữ trên app (ck*), admin › Trang giới thiệu khóa (COURSE_INFO, SYLLABUS) */
const t = A.uiTx,
  khach = () => !!(A.auth && A.auth.guest);

/* ---------- Bốn ô thông tin ---------- */
/* Thời lượng: cùng phép tính với tư vấn (A.goalLegWeeks), theo số giờ mỗi ngày của người đang xem, chưa có thì theo mức ít nhất của tốc độ (A.hpdCua); lớp có giáo viên thì theo lịch lớp. Trả [số bài và thời gian, câu nói rõ tính theo gì] */
const thoiLuong = (c: KhoaHoc): [string, string] => {
  const lop = A.curClass(c);
  if (lop)
    return [
      t('durWkCls', {
        buoi: c.sessions,
        tuan: A.lauTx(Math.ceil(c.sessions / lop.lop)),
      }),
      t('curClass', lop),
    ];
  const h = A.hpdCua(c),
    gm = Math.round(h * 60),
    de = A.goalMockWeeks ? A.goalMockWeeks(c.id, h) : 0,
    buoi = A.HBM(c),
    bai = A.lessonMins(c),
    gio = gm % 60 ? (gm > 60 ? Math.floor(gm / 60) + ' giờ ' : '') + (gm % 60) + ' phút' : gm / 60 + ' giờ';
  return [
    t('durWk', {
      buoi: c.sessions,
      tuan: A.lauTx(A.goalLegWeeks(c.id, h), 'con'),
    }) + (de ? ', ' + t('durMock', { tuan: A.lauTx(de, 'con') }) : ''),
    t('durWkSub', { gio, ngay: +(A.GOAL.daysPerWeek || 0) || 6 }) + (bai <= buoi * 0.75 ? ' ' + t('durWkApp', { phut: bai, tong: buoi / 60 }) : ''),
  ];
};
/* Học liệu ghi gọn: tên tài liệu đầu tiên trong ô Tài liệu, phần đủ nằm ở khối kể kỹ bên dưới */
const hocLieu = (sach: string) => sach.split(/\. | \(|, | và /)[0].replace(/\.$/, '');
export function ThongTinNhanh({ c }: { c: KhoaHoc }) {
  const I = A.COURSE_INFO[c.id];
  if (!I) return null;
  const [lau, theo] = thoiLuong(c);
  const O: [string, string, string][] = [
    ['timer', t('ckDur'), lau],
    ['flag', t('ckLevel'), `${I.from}\u00a0→\u00a0${I.to}`],
    ['book', t('ckBook'), hocLieu(I.books || I.booksHead || '')],
    ['users', t('ckFit'), c.fit || ''],
  ];
  return (
    <div className="flex flex-col gap-2">
      <div className="cd-facts ck-facts grid grid-cols-[1.15fr_minmax(max-content,.8fr)_1.1fr_1.15fr] gap-2.5 max-1300:grid-cols-2 max-640:gap-2">
        {O.filter((o) => o[2]).map(([ve, nhan, chu]) => (
          <div key={ve}>
            <small>
              <Icon ve={ve} s={15} />
              {nhan}
            </small>
            <b>{chu}</b>
          </div>
        ))}
      </div>
      <p className="m-0 text-14 text-mute">{theo}</p>
    </div>
  );
}

/* ---------- Danh sách bài ---------- */
const NHAN_LOAI: Record<string, [string, string]> = {
  test: ['t-red', 'Kiểm tra'],
  review: ['t-gray', 'Ôn & chữa'],
};
/* Bài demo (tên bắt đầu bằng "Demo:") đứng tạm chỗ một bài của lộ trình: gắn nhãn riêng, nói rõ bài thật học gì */
const DEMO = /^Demo\s*:\s*/i;
type Dong = { x: DongLoTrinh; s?: Bai };
/* Lộ trình (SYLLABUS) ghép với bài đã có trên app. Bài lấy từ OLMS: tên theo bài học, một bài chỉ có một tên ở mọi trang */
const dongCua = (c: KhoaHoc): Dong[] => {
  const S1 = A.sessionsOf(c.id),
    Y = A.SYLLABUS[c.id] || [],
    bai = (no: string | number) => S1.find((s) => String(s.no) === String(no)),
    co = new Set(Y.map((x) => String(x[0]))),
    D: Dong[] = Y.map((x) => {
      const s = bai(x[0]);
      return {
        x: s && s.src === 'olms' && s.title ? ([x[0], s.title, x[2], x[3]] as DongLoTrinh) : x,
        s,
      };
    });
  S1.forEach(
    (s) =>
      co.has(String(s.no)) ||
      D.push({
        x: [s.no, s.title, s.sub || (s.focus || []).map((f) => f[1]).join('; '), 'learn'],
        s,
      }),
  );
  if (!Y.length) A.upcomingOf(c.id).forEach((u) => co.has(String(u.no)) || D.push({ x: [u.no, u.title, u.focus || '', 'learn'] }));
  return D;
};
function HangBai({ c, d, S, dayDu, dang, moKhoa }: { c: KhoaHoc; d: Dong; S: Bai[]; dayDu: boolean; dang: boolean; moKhoa: (i: number) => void }) {
  const { x, s } = d,
    quyen = A.courseAccess(c.id),
    vao = !!s && A.sessionOpen(c.id, s.id),
    i = s ? S.indexOf(s) : -1,
    hoc = quyen === 'on' && vao,
    st = s && hoc ? A.sessionStats(s) : null,
    mo = vao && (quyen !== 'on' || A.sessionUnlocked(i, S)),
    khac = s && s.title && s.title !== x[1] ? s : null /* bài mẫu có tên khác lộ trình: ghi đúng tên sẽ thấy khi mở */,
    demo = !!khac && DEMO.test(khac.title),
    tenDemo = demo ? khac!.title.replace(DEMO, '') : '',
    ten = demo ? tenDemo.charAt(0).toUpperCase() + tenDemo.slice(1) : khac ? khac.title : x[1],
    phu = demo ? t('sesDemoSub', { ten: x[1] }) : khac ? khac.sub || x[2] : x[2],
    loai = NHAN_LOAI[x[3]];
  const tt = !st ? 'cho' : !mo ? 'locked' : st.pct >= A.pass() - 1e-9 ? 'passed' : st.done || st.prog >= 100 ? 'done' : st.started ? 'doing' : 'new',
    xong = tt === 'passed' || tt === 'done',
    nx = quyen === 'on' && dang ? A.nextSession(c.id) : null /* đang xem chương trình khác: không gọi bài nào là bài tiếp theo */,
    keTiep = !!s && !!nx && nx.id === s.id && !xong,
    dung = st && st.acc != null ? `, đúng ${st.acc}%` : '' /* vòng tròn: % hoạt động đã làm, cùng số với màn học; % đúng ghi bằng chữ */,
    chuTT = tt === 'passed' ? 'Đã đạt' + dung : tt === 'done' ? 'Đã học xong' + dung : tt === 'doing' ? `Đã làm ${st!.prog}%` + dung : '',
    /* học xong mà còn bài chưa nộp: nói ngay ở danh sách, không để dấu tích xanh che mất */
    H = A.hw && st && mo && xong ? A.hw.nav(s!) : null,
    gdSap = !s && A.sessionsOf(c.id).length > 0;
  const ruot = (
    <>
      <span className={'pring ' + (tt === 'cho' || tt === 'new' ? '' : tt)} style={kieu({ '--p': st && mo ? st.prog : 0 })}>
        <span>{xong ? <Icon ve="check" s={16} /> : x[0]}</span>
      </span>
      <span className="ck-tx min-w-0 flex-1 flex flex-col items-start gap-0.5">
        <b>{ten}</b>
        {phu ? <small className={dayDu ? '' : 'line-clamp-2'}>{phu}</small> : null}
        {keTiep || chuTT || loai || demo || gdSap || (H && H.left) ? (
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-0.5">
            {keTiep ? <span className="tag t-red sess-now">{t('sesNext')}</span> : null}
            {demo ? <span className="tag t-blu">{t('sesDemoTag')}</span> : null}
            {loai ? <span className={'tag ' + loai[0]}>{loai[1]}</span> : null}
            {gdSap ? <span className="tag t-gray">Sắp mở</span> : null}
            {chuTT ? <span className={'text-13 font-semibold ' + (tt === 'passed' ? 'text-grnI' : 'text-orgI')}>{chuTT}</span> : null}
            {H && H.left ? <span className={`tag er-t-${H.c} sess-hw`}>{H.t}</span> : null}
          </span>
        ) : null}
      </span>
      {gdSap ? null : <span className="flex-none text-mute">{<Icon ve={mo || (s && hoc) ? 'next' : 'lock'} s={16} />}</span>}
    </>
  );
  const cls = `ck-b ${tt}${keTiep ? ' nay' : ''}`;
  /* mở: vào bài; chưa tới lượt: hỏi có muốn học trước không; chưa có gói, hết hạn: ổ khóa chung (login.js) */
  return (
    <li className="sess-row" data-tour-at="sessions">
      {gdSap ? (
        <div className={cls + ' sap'}>{ruot}</div>
      ) : mo ? (
        <a className={cls} href={A.url.lesson(s!.id)}>
          {ruot}
        </a>
      ) : st ? (
        <button
          type="button"
          className={cls}
          data-locked={i}
          aria-label={`Bài ${s!.no}: ${ten}. ${A.skipText('skipBadge', { prev: 'Bài ' + i })}. Bấm để mở`}
          onClick={() => moKhoa(i)}
        >
          {ruot}
        </button>
      ) : (
        <button type="button" className={cls + ' g-locked'} {...{ [quyen === 'exp' ? 'data-shop' : 'data-checkout']: c.id }}>
          {ruot}
        </button>
      )}
      {A.notesBtns && st && mo && (dayDu || keTiep) ? (
        <div className="ck-nb flex flex-wrap gap-x-3 pl-13 pb-1.5">
          <Html h={A.notesBtns(s!, 'sn-btn')} />
        </div>
<<<<<<< HEAD
      </>
    );
    const cls = `cd-ses${x[3] !== 'learn' ? ' ' + x[3] : ''}${dang && !mo ? ' cho' : ''}`;
    return dang ? (
      <a key={i} className={cls} href={A.url.buoi(c.id, x[0])}>
        {ruot}
      </a>
    ) : (
      <div key={i} className={cls}>
        {ruot}
      </div>
    );
=======
      ) : null}
    </li>
  );
}
/* Chia giai đoạn theo mốc kiểm tra thật trong lộ trình (A.curStages). Mở sẵn giai đoạn của bài đang học, chỉ hiện vài bài quanh bài đó; bấm tên giai đoạn, hoặc Xem tất cả, thì hiện đủ */
const GON = 8; /* màn hẹp: app.css chỉ để lại 5 bài đầu của cửa sổ gọn (.ck-l.gon) */
export function DanhSachBai({ c, dang, moKhoa }: { c: KhoaHoc; dang: boolean; moKhoa: (i: number) => void }) {
  const D = dongCua(c),
    S = A.sessionsOf(c.id),
    GD = A.curStages(D.map((d) => d.x)),
    G = GD.length > 1 ? GD : [{ items: D.map((d) => d.x), test: '' }],
    nx = A.courseAccess(c.id) === 'on' ? A.nextSession(c.id) : null,
    tim = nx ? D.findIndex((d) => d.s && d.s.id === nx.id) : -1,
    at = Math.max(0, tim),
    dauCua = G.map((_, k) => G.slice(0, k).reduce((n, g) => n + g.items.length, 0)),
    g0 = Math.max(0, dauCua.filter((d) => d <= at).length - 1);
  /* null: gọn như lúc mới vào; còn lại là các giai đoạn đang mở, hiện đủ bài */
  const [mo, datMo] = useState<number[] | null>(null);
  if (!D.length) return null;
  const het = !!mo && mo.length === G.length,
    don = c && A.sesW(c),
    n = D.length,
    thieu = S.length < n && S.length > 0,
    a = dauCua[g0],
    /* cửa sổ gọn: một bài đã học phía trên, bài đang học, các bài kế */
    tu = Math.max(a, Math.min(at - 1, a + G[g0].items.length - GON));
  const bam = (k: number) => {
    const nay = mo || [];
    datMo(nay.includes(k) ? nay.filter((z) => z !== k) : [...nay, k]);
>>>>>>> origin/main
  };
  return (
    <aside className="ck-ds card flex flex-col gap-3 p-4.5 max-640:p-3.5" aria-label={t('ckList')}>
      <h3 className="m-0 text-18">
        {t('ckList')} <span className="text-ink2 font-semibold">({n + ' ' + don})</span>
      </h3>
      {thieu ? (
        <p className="m-0 text-14 text-ink2">
          {t(A.courseAccess(c.id) === 'on' ? 'sesOpenNote' : khach() ? 'sesTryNote' : 'sesTryNote2', { n: S.length, tong: n })}
        </p>
      ) : null}
      {G.map((g, k) => {
        const du = !!mo && mo.includes(k),
          gon = !mo && k === g0,
          W = D.slice(dauCua[k], dauCua[k] + g.items.length),
          H = du ? W : gon ? (W.length <= GON + 1 ? W : D.slice(tu, tu + GON)) : [];
        return (
          <section key={k} className="flex flex-col gap-1">
            {G.length > 1 ? (
              <button type="button" className="ck-gd" aria-expanded={!!H.length} onClick={() => bam(k)}>
                <span className="min-w-0">
                  <b>{`Giai đoạn ${k + 1} · ${A.curClass(c) ? 'Buổi' : 'Bài'} ${g.items[0][0]}–${g.items[g.items.length - 1][0]}`}</b>
                  {g.test ? <small>{t('ckEnd', { ten: g.test })}</small> : null}
                </span>
                <Icon ve="next" s={16} />
              </button>
            ) : null}
            {H.length ? (
              <ol className={'ck-l' + (du ? '' : ' gon')}>
                {H.map((d) => (
                  <HangBai key={d.x[0]} c={c} d={d} S={S} dayDu={du} dang={dang} moKhoa={moKhoa} />
                ))}
              </ol>
            ) : null}
          </section>
        );
      })}
      {n > GON + 1 ? (
        <button
          type="button"
          className="btn b-o justify-center"
          data-allses=""
          aria-expanded={het}
          onClick={() => datMo(het ? null : G.map((_, k) => k))}
        >
          {t(het ? 'ckLess' : 'ckAll', { n })}
        </button>
      ) : null}
    </aside>
  );
}

/* ---------- Kể kỹ về một chặng ---------- */
export function ChiTietChang({ c }: { c: KhoaHoc }) {
  const I = A.COURSE_INFO[c.id];
  if (!I) return null;
  const Muc = ({ ten, children }: { ten: string; children: ReactNode }) => (
    <div>
      <h3 className="cd-h">{ten}</h3>
      {children}
    </div>
  );
  return (
    <section className="ck-ct card grid grid-cols-2 gap-x-8 gap-y-6 p-5 max-760:grid-cols-[minmax(0,1fr)] max-640:p-3.5">
      <Muc ten="Chặng này dành cho ai">
        <p>{I.who}</p>
      </Muc>
      <Muc ten={t('ckBook')}>
        <p>{I.books}</p>
      </Muc>
      <Muc ten="Trọng tâm đào tạo">
        <ul className="cd-ul m-0 pl-4.5 flex flex-col gap-1.5 text-15 text-ink2">
          {(I.focus || []).map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>
      </Muc>
      <Muc ten="Học xong, bạn có thể">
        <ul className="cd-ul m-0 p-0 flex flex-col gap-1.5 text-15 text-ink2 [list-style:none] [&_li]:flex [&_li]:gap-2 [&_li]:items-start [&_svg]:flex-none [&_svg]:mt-1 [&_svg]:text-grn">
          {(I.can || []).map((f, i) => (
            <li key={i}>
              <Icon ve="check" s={16} />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </Muc>
      <div className="col-span-full">
        <h3 className="cd-h">Kiểm tra và đánh giá</h3>
        <div className="cd-checks grid grid-cols-[repeat(auto-fit,minmax(min(100%,180px),1fr))] gap-2.5 [&_span]:text-14">
          {(I.checks || []).map((x, i) => (
            <div key={i}>
              <b>{x[0]}</b>
              <span>{x[1]}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 flex gap-2 items-start text-ink2 text-15 [&_svg]:text-amb [&_svg]:flex-none [&_svg]:mt-0.5">
          <Icon ve="bulb" s={16} />
          {' ' + I.next}
        </p>
      </div>
    </section>
  );
}
