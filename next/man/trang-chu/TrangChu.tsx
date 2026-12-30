import { useEffect, useRef, type ReactNode } from 'react';
import { A, chu, type Bai, type KhoaHoc } from '../nen/app';
import { CauBe, Icon, mauMuc, MoDau } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, useDuLieu } from '../nen/man';
import { TheKhoa } from '../khoa-hoc/the';
import { TheLoTrinh } from '../lo-trinh/manh';
import { TheChang, type Nay } from './TheChang';

/* Trang chủ của người đã đăng nhập (khách: views/guest.js). Trên xuống: đơn chờ xác nhận, hỏi chặng bắt đầu, việc học tiếp, tài khoản, lộ trình hôm nay, việc cần làm, chặng đang học, module.
   Khối nào hiện với loại học viên nào: A.hien (src/js/loai-hv.js, docs/16) */
const t = A.uiTx;
const chao = () => {
  const h = new Date().getHours();
  return h < 4 ? 'Chào buổi tối' : h < 11 ? 'Chào buổi sáng' : h < 14 ? 'Chào buổi trưa' : h < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
};
/* Mỗi kỳ thi một chặng đang học, tối đa hai; đủ mọi chặng xem ở Khóa học (tài khoản 11 chặng từng làm Trang chủ dài 6.600px) */
const changDangHoc = () => {
  const ra = [A.findCourse(A.myCourse())].filter(Boolean) as KhoaHoc[];
  A.studyExams().forEach((e) => {
    if (ra.some((c) => c.exam === e)) return;
    const L = A.goalLegs(e).L.filter((c) => A.courseAccess(c.id) === 'on' && A.courseHasLessons(c)),
      c = L.find((x) => A.courseDoneN(x) < A.courseTotalN(x)) || L[0];
    if (c) ra.push(c);
  });
  return ra.slice(0, 2);
};
/* Quay lại giữa bài: nói đang dở phần nào và còn mấy câu sai, để biết bấm Học tiếp là vào đâu */
const dangDo = (s: Bai) => {
  const i = A.sesAt(s),
    w = A.mistakes ? A.mistakes.count(s) : 0;
  return [
    i >= 0 ? t('heroPart', { i: i + 1, n: s.parts.length, ten: s.parts[i].title || s.parts[i].name }) : '',
    w ? t('heroWrong', { n: w }) : '',
  ]
    .filter(Boolean)
    .join('. ');
};

/* Việc học tiếp: một câu to, một nút đặc màu */
function HocTiep({ days }: { days: number | null }) {
  const st = A.store.get(),
    H = A.heroCta(),
    owns = A.COURSES.some((c) => c.owned),
    s = H.s,
    c = H.c;
  /* nghỉ từ 2 ngày trọn: chào ngắn, nút chính là việc 5 phút (VSTEP, có Luyện nhanh) */
  const nghi = H.mine && A.awayDays ? A.awayDays() : 0,
    nhanh = nghi >= 2 && !!s && !H.renew && !!A.openQs && !!c && c.exam === 'VSTEP';
  /* Nút thứ hai: người học hai kỳ thi có lối vào bài kế tiếp của kỳ thi kia; còn lại là Luyện tập */
  const khac =
    H.mine && c
      ? [...new Set(A.COURSES.map((x) => x.exam))]
          .flatMap((e) => (e === c.exam ? [] : A.goalLegs(e).L))
          .concat(A.COURSES)
          .map((x) => (x.owned && x.exam !== c.exam && A.courseAccess(x.id) === 'on' ? { c: x, s: A.nextSession(x.id) } : null))
          .find((x) => x && x.s && !A.sessionStats(x.s).done) /* kỳ thi kia đã học hết thì thôi mời */
      : null;
  let phu: ReactNode = null;
  if (nhanh) phu = [H.href, t('hzLesson', { n: s!.no })];
  else if (H.alt) phu = [H.alt.href, H.alt.btn];
  else if (khac && khac.s) phu = [A.url.lesson(khac.s.id), `${khac.c.exam}: Bài ${khac.s.no}`];
  else if (A.testExams(A.PRACTICE).length && H.href !== '#/luyen-tap') phu = ['#/luyen-tap', 'Luyện tập'];
  const P = phu as [string, string] | null,
    nay0 = c ? dangDung(c, s, H.renew ? 'thcDung' : H.mine ? (H.started ? 'thcNay' : 'thcTiep') : 'thcThu') : undefined,
    loiChao = `${chao()}, ${st.profile.name || 'bạn'}`,
    ten = s ? (
      <>
        {t('hzLesson', { n: s.no })}
        <br />
        {/* chữ một tiếng không đứng lẻ cuối dòng */}
        {s.title.replace(/ (a|an|the|và|I) /gi, ' $1\u00a0')}
      </>
    ) : H.renew ? (
      t('hzExpired')
    ) : !owns && !H.mine ? (
      t('heroNewT')
    ) : (
      c && nay0 === null ? t('hzAllDone') : chu('heroTitle', 'Hôm nay bạn học gì?')
    ),
    duoi =
      (nhanh ? t('hzBack', { n: nghi }) : (s && H.started && H.mine && dangDo(s)) || H.note) +
      (!nhanh && days != null && days >= 0 && H.mine && !owns ? t('heroDays', { n: days }) : '') +
      '.',
    nut = (
      <>
        {nhanh ? (
          <a className="btn b-r" data-tour-at="resume" href="#/luyen-tap/luyen-nhanh">
            {t('hzBack5') + ' '}
            <Icon ve="next" s={18} />
          </a>
        ) : (
          /* resume: bước tour nói về nút Học tiếp */
          <a className="btn b-r" data-tour-at={s ? 'resume' : undefined} data-renew={H.renew || undefined} href={H.href}>
            {(s ? t(H.started ? 'hzGoOn' : 'hzStart') : H.btn) + ' '}
            <Icon ve="next" s={18} />
          </a>
        )}
        {P ? (
          <a className="btn b-o" href={P[0]}>
            {P[1]}
          </a>
        ) : null}
      </>
    );
  /* Đã biết đang ở chặng nào: thẻ chặng có con đường tới đích, không có hình bé (mẫu anh gửi 30/12/2026); đổi bé ở Hồ sơ */
  if (c && A.sessionsOf(c.id).length)
    return (
      <TheChang
        c={c}
        chao={loiChao}
        ten={ten}
        phu={duoi}
        nut={nut}
        nay={nay0 || null}
        link={H.mine || (owns && !H.renew) ? (x) => A.url.lesson(x.id) : undefined}
        tien={owns}
      />
    );
  /* Chưa có chặng nào để vẽ đường: khối mở đầu có bé */
  return (
    <MoDau
      tourBe="buddy"
      mood={H.renew ? 'think' : 'hi'}
      tren={
        <>
          <span>{loiChao}</span>
          <Html h={A.titles ? A.titles.chip() : ''} />
        </>
      }
      ten={ten}
      phu={duoi}
      nut={nut}
      noi={
        <>
          {H.renew ? t('hzExpSay') : <CauBe kieu="hi" hat={new Date().getDate()} />}{' '}
          <a className="inline-block ml-1 font-bold text-acI" href="#/ho-so/ban-dong-hanh">
            {t('hzBuddy')}
          </a>
        </>
      }
    />
  );
}
/* Bài đang đứng trên con đường; null: đã học hết chặng */
const dangDung = (c: KhoaHoc, s: Bai | null | undefined, k: string): Nay | null => {
  const S = A.sessionsOf(c.id),
    b = s || S.find((x) => !A.sessionStats(x).done);
  if (!b) return S.length < A.courseTotalN(c) ? { i: S.length, nhan: t('hzSoon'), ten: t('hzSoon') } : null;
  const i = A.sesAt(b),
    p = i >= 0 ? b.parts[i] : null;
  return { i: S.findIndex((x) => x.id === b.id), nhan: t(k), ten: (p && (p.title || p.name)) || b.title };
};

/* Kỳ thi đang theo (cùng cách chọn với moKho ở luyen-tap/the-de.tsx). Thẻ ghi tên kỳ thi nên link trỏ thẳng kho đề của kỳ thi đó */
const kyMo = (D: { id: string }[]) => {
  const K = A.testExams(D),
    m = A.pickExam();
  return K.includes(m) ? m : K[0] || 'VSTEP';
};
/* Chưa có khóa còn hạn: các lối dùng thử, mỗi lối một thẻ (docs/10 mục 79). Hết câu hỏi thử hay đã có gói Mentor thì ẩn ô Mentor.
   Số đề đếm từ đề đang mở của kỳ thi mà trang Luyện tập, Thi thử sẽ mở ra; kỳ thi đó không mở đề nào thì ẩn thẻ */
function DungThu() {
  const H = A.heroCta(),
    owns = A.COURSES.some((c) => c.owned),
    b1 = owns && H.c ? A.sessionsOf(H.c.id)[0] : null,
    kyP = kyMo(A.PRACTICE),
    kyM = kyMo(A.MOCKS),
    soP = A.tryCount(kyP).p,
    soM = A.tryCount(kyM).m,
    conCau = A.mq && A.mq.freeLeft ? A.mq.freeLeft() : 1,
    coMentor = !!(A.mentor && A.mq && (A.mq.right().ok || A.mq.right().cho || A.mentor().pend));
  /* biểu tượng, khóa chữ (thêm S: mô tả, G: chữ ở chân thẻ), link, số {n} */
  const L: { ve: string; k: string; s: string; g: string; href: string; n: number; ky?: string }[] = [];
  if (b1) {
    const k = A.didSes(b1.id) ? 'fHomeE' : 'fHomeE0';
    L.push({ ve: 'book', k, s: k + 'S', g: k + 'G', href: A.url.lesson(b1.id), n: 1 });
  }
  if (soP) L.push({ ve: 'test', k: owns ? 'fHomeAExp' : 'fHomeA', s: 'fHomeAS', g: 'fHomeAG', href: A.url.kho(kyP), n: soP, ky: kyP });
  if (soM) L.push({ ve: 'timer', k: owns ? 'fHomeBExp' : 'fHomeB', s: 'fHomeBS', g: 'fHomeBG', href: A.url.khoThi(kyM), n: soM, ky: kyM });
  if (!owns && !coMentor && conCau) L.push({ ve: 'mentor', k: 'fHomeD', s: 'fHomeDS', g: 'fHomeDG', href: '#/hoi-mentor', n: conCau });
  if (!L.length) return null;
  const viet = (k: string, x: (typeof L)[0]) => t(k, { n: x.n, ky: x.ky || '', chang: H.c ? A.courseName(H.c) : '' });
  return (
    <section className="stack f-open">
      <div className="sec-h">
        <h2>{t(owns ? 'fHomeTExp' : 'fHomeT')}</h2>
      </div>
      <div className="f-open-g grid [grid-auto-flow:column] [grid-auto-columns:minmax(0,1fr)] gap-4 max-860:[grid-auto-flow:row] max-860:gap-3">
        {L.map((x) => (
          <a
            key={x.href}
            className="card f-open-the flex flex-col p-5 rounded-20 text-ink no-underline [transition:box-shadow_.18s] can-hover:hover:[box-shadow:0_14px_30px_-18px_rgba(18,21,28,.35)] can-hover:[&:hover_.f-open-mt]:bg-ac can-hover:[&:hover_.f-open-mt]:text-white max-860:px-4 max-860:pt-3.5 max-860:pb-2.5"
            href={x.href}
          >
            <span className="flex flex-col gap-3.5 max-860:flex-row max-860:items-center max-860:gap-3">
              <span className="gt-s-ic size-13 rounded-14 max-860:size-11 max-860:rounded-12" style={mauMuc(x.ve)}>
                <Icon ve={x.ve} s={26} />
              </span>
              <b className="text-18 leading-[1.35] max-860:text-17">{viet(x.k, x)}</b>
            </span>
            <span className="mt-2 mb-4 text-15 leading-[1.55] text-mute max-860:mb-2.5">{viet(x.s, x)}</span>
            <span className="flex items-center justify-between gap-3 mt-auto pt-3.5 [border-top:1px_solid_var(--line)] text-15 font-bold text-acI max-860:pt-2">
              {viet(x.g, x)}
              <span className="f-open-mt grid place-items-center flex-none size-9 max-860:size-8 rounded-full bg-acT [transition:background_.18s,color_.18s]">
                <Icon ve="toi" s={17} />
              </span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

/* Module luyện thêm (mở hết cho mọi người, 30/12/2026). Thẻ có ô làm thử ngay (gtry.js tự sửa thẳng trong thẻ): React chỉ đặt HTML một lần, vẽ lại trang không làm mất phần đang làm thử */
function ModuleThem() {
  const L = A.modDs(),
    ten = chu('mineMods', 'Module luyện thêm'),
    phu = chu('mineModsSub', 'Bạn làm thử ngay tại đây, hoặc mở module để học đủ bài.');
  if (!L.length) return null;
  if (!A.hien('moduleThu')) return <Html h={A.gModsRow(L, ten)} />;
  const D = L.slice(0, 3);
  return <KhungThu key={D.map((M) => M.id).join() + phu} h={() => A.gModsSection(D, ten, phu)} />;
}
/* Đặt nguyên một khối HTML do src/js tự quản, không thêm thẻ bọc */
function KhungThu({ h }: { h: () => string }) {
  const r = useRef<{ __html: string; cls: string; id: string; nhan: string } | null>(null);
  if (!r.current) {
    const T = document.createElement('template');
    T.innerHTML = h();
    const e = T.content.firstElementChild!;
    r.current = { __html: e.innerHTML, cls: e.className, id: e.id, nhan: e.getAttribute('aria-labelledby') || '' };
  }
  const { cls, id, nhan } = r.current;
  return <section className={cls} id={id} aria-labelledby={nhan} dangerouslySetInnerHTML={r.current} />;
}

/* Ca trực Mentor mở, đóng, quay lại tab: dòng Mentor đổi theo. Danh sách Mentor đang trực chỉ có sau lần hỏi máy chủ nên hỏi ngay, có dữ liệu thì vẽ lại */
let veLaiMentor: (() => void) | null = null,
  daNghe = false;
function useTrucMentor(ve: () => void) {
  useEffect(() => {
    const mq = A.mq;
    if (!mq) return;
    let cu = JSON.stringify(A.homeMentorState(A.COURSES.some((c) => c.owned)));
    const kiem = () => {
      if (document.hidden) return;
      const moi = JSON.stringify(A.homeMentorState(A.COURSES.some((c) => c.owned)));
      if (moi !== cu) {
        cu = moi;
        ve();
      }
    };
    const hoi = () => {
      if (document.hidden) return;
      if (mq.poll) mq.poll(true);
      kiem();
    };
    veLaiMentor = kiem;
    if (!daNghe && mq.onSync) {
      daNghe = true;
      mq.onSync(() => setTimeout(() => veLaiMentor && veLaiMentor(), 0));
      setTimeout(() => mq.poll && mq.poll(true), 0);
    }
    const nhip = setInterval(kiem, 60000);
    document.addEventListener('visibilitychange', hoi);
    return () => {
      veLaiMentor = null;
      clearInterval(nhip);
      document.removeEventListener('visibilitychange', hoi);
    };
  }, [ve]);
}

function TrangChu() {
  const ve = useDuLieu();
  useTrucMentor(ve);
  const p = A.store.get().profile,
    owns = A.COURSES.some((c) => c.owned),
    H = A.heroCta(),
    days = p.examDate ? Math.ceil((+new Date(p.examDate) - +new Date(A.today())) / 864e5) : null,
    hoi = A.startAskAll(),
    HM = A.homeMentorState(owns),
    het = A.loaiHV() === 'het';
  return (
    <>
      {/* đơn chờ xác nhận là điều học viên mở app để xem: nằm trên cùng */}
      <Html h={A.ordCard ? A.ordCard() : ''} />
      <Html h={hoi} />
      {/* đang hỏi bắt đầu từ chặng nào thì chưa ghi sẵn chặng, chưa mời học bài: hai chỗ sẽ nói khác nhau */}
      {hoi ? null : <HocTiep days={days} />}
      <Html h={A.afiPickNote ? A.afiPickNote() : ''} />
      {/* hết hạn hẳn: khối đầu trang đã có nút Gia hạn */}
      <Html h={owns && A.account().active.length ? A.expiryNote() : ''} />
      <Html h={A.tkNote ? A.tkNote(true) : ''} />
      <Html h={owns || !A.hasAccount() ? '' : A.accountCard()} />
      {A.hien('thu') ? <DungThu /> : null}
      <Html h={A.earlyBanner()} />
      {/* đang hết hạn: không giao việc hôm nay; qua ngày thi thì vẫn hỏi kết quả */}
      {!H.renew || (days != null && days < 0) ? <TheLoTrinh /> : null}
      <Html h={A.examRegReminder()} />
      <Html h={A.todoTiles(A.homeMentor(HM))} />
      <Html h={owns ? A.accountCard() : ''} />
      {owns ? (
        <section className="stack">
          <div className="sec-h">
            <h2>{het ? t(A.daLam() ? 'homeMineExp' : 'homeMineExp0') : chu('homeMine', 'Chặng đang học')}</h2>
            <a className="muted" style={{ fontSize: 14 }} href="#/khoa-hoc">
              Xem tất cả
            </a>
          </div>
          <div className="luoi grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))]">
            {changDangHoc().map((c) => (
              <TheKhoa key={c.id} c={c} />
            ))}
          </div>
        </section>
      ) : null}
      <ModuleThem />
    </>
  );
}

dangKy('home', () => ({ title: 'Trang chủ', edit: () => '#/chu-giao-dien', than: <TrangChu /> }));
