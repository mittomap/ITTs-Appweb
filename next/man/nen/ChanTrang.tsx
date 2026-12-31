import { Fragment, useEffect, useReducer, useRef, type ReactNode } from 'react';
import { A } from './app';

/* Chân trang của trung tâm ở mọi trang khách xem khi chưa đăng nhập (anh 30/12/2026: "ở tất cả các trang con như tư vấn lộ trình, học thử, học phí để gắn footer của trung tâm").
   Cùng nội dung, cùng màu với chân trang web giới thiệu. Chữ: web ghi ra assets/data/chan-trang.json, app đọc khi khách cuộn gần tới; chưa đọc được thì hiện A.CHAN_TRANG.
   Số điện thoại, email, fanpage: A.CONTACT. Kỳ thi đang ẩn (A.examList) thì không có trong cột Luyện thi. Khung.tsx gắn; màn làm bài, thi (v.full) và người đã đăng nhập thì không có. */
const goc = () => {
  try {
    return new URL(A.uiTx('termsUrl')).origin;
  } catch {
    return 'https://thetutors.edu.vn';
  }
};
let tuWeb: Partial<typeof A.CHAN_TRANG> | null = null,
  daXin = false;
const Cot = ({ ten, cls = '', children }: { ten: string; cls?: string; children: ReactNode }) => (
  <div className={cls}>
    <h2 className="m-0 mb-3 text-16 font-semibold text-white max-759:mb-1">{ten}</h2>
    <ul className="ct-ds m-0 p-0 list-none flex flex-col gap-2.5 text-15 max-759:gap-0 max-759:text-14">{children}</ul>
  </div>
);
const Muc = ({ href, ngoai, children }: { href: string; ngoai?: boolean; children: ReactNode }) => (
  <li>
    <a href={href} {...(ngoai ? { target: '_blank', rel: 'noopener' } : {})}>
      {children}
    </a>
  </li>
);
/* Bỏ tên kỳ thi đang ẩn khỏi câu chữ: bỏ câu mở đầu bằng "TOEIC là", rồi bỏ tên trong chuỗi liệt kê. Mở lại kỳ thi thì câu gốc tự trở về */
const boKy = (t: string, an: string[]) =>
  an.reduce((x, k) => x.replace(new RegExp(`(^|\\. )${k} là [^.]*\\. ?`, 'g'), '$1').replace(new RegExp(`, ${k}\\b|\\b${k}, `, 'g'), ''), t);
const gon = (u: string) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

/* Địa chỉ dài: chỉ xuống dòng sau @ hoặc /, không gãy giữa chữ */
const DiaChi = ({ t }: { t: string }) =>
  t.split(/(?<=[@/])/).map((x, i) => (
    <Fragment key={i}>
      {i ? <wbr /> : null}
      {x}
    </Fragment>
  ));

export function ChanTrang() {
  const [, ve] = useReducer((n: number) => n + 1, 0),
    o = useRef<HTMLElement>(null);
  useEffect(() => {
    if (daXin || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (es) => {
        if (!es.some((e) => e.isIntersecting)) return;
        io.disconnect();
        if (daXin) return;
        daXin = true;
        fetch(goc() + '/assets/data/chan-trang.json')
          .then((r) => (r.ok ? r.json() : null))
          .then((d) => {
            if (!d || !Array.isArray(d.policies) || !Array.isArray(d.exams)) return;
            tuWeb = d;
            ve();
          })
          .catch(() => {}); /* mất mạng: giữ bản có sẵn */
      },
      { rootMargin: '300px' },
    );
    io.observe(o.current!);
    return () => io.disconnect();
  }, []);
  const D = { ...A.CHAN_TRANG, ...tuWeb },
    C = A.contact(),
    w = goc() + '/',
    so = (s: string) => s.replace(/\D/g, ''),
    KY = A.examList(),
    an = Object.keys(A.EXAMS).filter((k) => !KY.includes(k));
  return (
    <footer
      ref={o}
      className="ct-foot"
      onClick={(e) => {
        /* bấm mục của chính trang đang xem: địa chỉ không đổi nên tự lên đầu trang */
        const a = (e.target as Element).closest('a[href^="#/"]');
        if (a && a.getAttribute('href') === A.loc.hash) scrollTo({ top: 0, behavior: 'smooth' });
      }}
    >
      <div className="ct-in">
        <div className="grid grid-cols-[minmax(0,1.1fr)_minmax(0,.95fr)_minmax(0,1.2fr)_minmax(0,.9fr)] gap-8 max-1023:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,1fr)] max-759:grid-cols-[repeat(2,minmax(0,1fr))] max-759:gap-x-3.5 max-759:gap-y-4">
          <div className="max-1023:col-span-full">
            <img src="assets/logo-white.png" width="320" height="164" alt="The Tutors" loading="lazy" className="block h-14 w-auto mb-3" />
            <p className="m-0">{boKy(D.about, an)}</p>
          </div>
          <Cot ten={D.colCourses}>
            {D.exams
              .filter((x) => KY.includes(x.ex))
              .map((x) => (
                <Muc key={x.ex} href={`${w}${x.slug}/`} ngoai>
                  {x.name}
                </Muc>
              ))}
            <Muc href="#/hoc-thu">{A.uiTx('gNavTry')}</Muc>
            <Muc href={A.url.courses()}>{A.uiTx('gNavFee')}</Muc>
            {A.nguoiKy('mentor').length ? <Muc href="#/hoc-cung-mentor">{A.uiTx('gNavMen')}</Muc> : null}
            {A.nguoiKy('gv').length ? <Muc href="#/giao-vien-1-1">{A.uiTx('gNavGv')}</Muc> : null}
          </Cot>
          <Cot ten={D.colContact}>
            {C.zalo ? (
              <Muc href={'https://zalo.me/' + so(C.zalo)} ngoai>
                {'Zalo ' + C.zalo}
              </Muc>
            ) : null}
            {C.hotline ? <Muc href={'tel:' + so(C.hotline)}>{'Hotline ' + C.hotline}</Muc> : null}
            {C.email ? <Muc href={'mailto:' + C.email}>
                <DiaChi t={C.email} />
              </Muc> : null}
            {C.hours ? <li>{A.uiTx('ftHours', { gio: C.hours })}</li> : null}
            {[C.website, C.facebook2, C.facebook].filter((u): u is string => !!u).map((u) => (
              <Muc key={u} href={u} ngoai>
                <DiaChi t={gon(u)} />
              </Muc>
            ))}
          </Cot>
          <Cot ten={D.colPolicy} cls="ct-cs max-759:col-span-full">
            {D.policies.map((x) => (
              <Muc key={x.slug} href={`${w}${x.slug}/`} ngoai>
                {x.name}
              </Muc>
            ))}
          </Cot>
        </div>
        <div className="mt-7 max-759:mt-4 pt-5 flex flex-col gap-1.5 text-13 [border-top:1px_solid_rgba(255,255,255,.14)] [&_p]:m-0">
          <p>{`© ${new Date().getFullYear()} ${C.company || 'The Tutors'}. ${D.biz}`}</p>
          <p>{boKy(D.legal, an)}</p>
          {A.doLuong && A.doLuong.co() ? (
            <p>
              <button type="button" className="[border:0] [background:none] p-0 [font:inherit] text-inherit underline cursor-pointer" data-ck-mo="">
                {A.uiTx('ckOpen')}
              </button>
            </p>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
