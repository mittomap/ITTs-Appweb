import { D, V, xemSeo } from '../lib/trang';
import { NoiReact } from './NoiReact';
import { DauTrang, Font, Goi, Ma } from './goi';

/* App học viên ở một trang. Khung, menu và các màn là thành phần trong ../man, app vẽ vào #app theo địa chỉ đang mở (bảng ROUTES ở src/js/app.js).
   p: đường dẫn trong D.trang, vd "thi-thu/de-2"; trang không có tên trong đó thì p chỉ để phân biệt */
const gon = (t: string) => t.replace(/ \| (App )?The Tutors$/, '');
export async function AppHocVien({ p }: { p: string }) {
  const { seo, mo, ke } = await xemSeo(p);
  return (
    <>
      <DauTrang />
      <div id="app" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: `<div class="boot brand-logo" aria-busy="true"><img class="lg-light" src="/assets/logo.png?v=${V}" alt="The Tutors" width="160" height="82"></div>` }} />
      <noscript>
        {mo && seo ? (
          <>
            <h1>{gon(seo[0])}</h1><p>{seo[1]}</p><p>Cần bật JavaScript để dùng ứng dụng.</p>
            <ul>{ke.map(([u, t]) => <li key={u}><a href={u ? `/${u}/` : '/'}>{gon(t)}</a></li>)}<li><a href="https://thetutors.edu.vn/">Web giới thiệu The Tutors</a></li></ul>
          </>
        ) : 'Cần bật JavaScript để dùng ứng dụng.'}
      </noscript>
      {seo ? <Ma js="window.ITTS_TT={p:location.pathname,t:document.title}" /> : null}
      {p === '' ? <template id="man-dau" dangerouslySetInnerHTML={{ __html: D.manDau }} /> : null}
      <Ma js="window.ITTS_NEXT=1" />
      <Ma js={D.som} />
      <Font />
      <script src="/content-data.js" />
      <Goi ten="hv" />
      <NoiReact />
    </>
  );
}
