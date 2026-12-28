import Head from 'next/head';
import du from '../.goi/trang.json';

/* Khung HTML của app. Next.js dựng sẵn trang (tiêu đề, thẻ chia sẻ, màn mở đầu), mã giao diện trong ../src vẽ phần còn lại vào #app, #admin.
   Các trang này không nạp React trên máy học viên (unstable_runtimeJS: false): app đã có bộ chuyển trang riêng (src/js/duong-dan.js), nạp thêm bộ của Next
   thì hai bên tranh nhau nút Quay lại, và điện thoại yếu phải tải thêm hơn 100 KB. Màn nào viết lại bằng React thì trang đó bỏ cờ này. */
type Trang = { t: string; d: string; a: string; r?: string; c: string };
export const D = du as { V: string; goc: string; trang: Record<string, Trang>; manDau: string; som: string };
const V = D.V, FONT = 'https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700&display=swap';
/* Gói mã lỗi (vừa có bản mới, file cũ đã mất) thì tải lại trang một lần */
const LAI = `<script>addEventListener('error',function(e){var s=e.target;if(s&&s.tagName==='SCRIPT'&&/^\\/goi\\//.test(s.getAttribute('src')||'')&&s.dataset.chinh&&!/[?&]r=/.test(location.search))location.replace(location.pathname+'?r='+Date.now()+location.hash)},true)</script>`;
const goi = (n: string) => `<script data-chinh="1" src="/goi/${n}-${V}.js"></script>`;
const FONTJS = `<script>(function(){var l=document.createElement('link');l.rel='stylesheet';l.href='${FONT}';document.head.appendChild(l)})()</script>`;

function Dau({ x, css, app }: { x: Partial<Trang>; css: string[]; app?: boolean }) {
  const u = x.c == null ? '' : D.goc.replace(/\/*$/, '/') + x.c;
  return (
    <Head>
      <meta name="viewport" content={'width=device-width, initial-scale=1' + (app ? ', viewport-fit=cover' : '')} />
      <meta name="theme-color" content="#F2F3F6" />
      <meta name="color-scheme" content="only light" />
      <meta name="darkreader-lock" />
      <meta name="app-version" content={'?v=' + V} />
      <link rel="icon" type="image/png" href={'/assets/favicon.png?v=' + V} />
      {x.r ? <meta name="robots" content={x.r} /> : null}
      <title>{x.t || 'The Tutors'}</title>
      {x.d ? <meta name="description" content={x.d} /> : null}
      {u ? <link rel="canonical" href={u} /> : null}
      {u && x.a ? <>
        <meta property="og:type" content="website" /><meta property="og:site_name" content="The Tutors" /><meta property="og:locale" content="vi_VN" />
        <meta property="og:title" content={x.t} /><meta property="og:description" content={x.d} /><meta property="og:url" content={u} />
        <meta property="og:image" content={x.a} /><meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" /><meta name="twitter:card" content="summary_large_image" />
      </> : null}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      {css.map((c) => <link key={c} rel="stylesheet" href={`/goi/${c}-${V}.css`} />)}
    </Head>
  );
}
/* Cả thân trang là HTML thô để các <script> chạy đúng thứ tự như bản tĩnh */
const Than = ({ html }: { html: string }) => <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: html }} />;

/* App học viên. p: đường dẫn trong D.trang; khac: địa chỉ sâu không có trang riêng (buổi học, đơn hàng, voucher).
   seo: tiêu đề, mô tả của trang được lên Google (RULES.seo); gg: công tắc đang bật; ke: các trang được lên Google khác, cho máy không chạy JavaScript đi tiếp */
export type TrangProps = { p: string; seo?: [string, string]; gg?: boolean; ke?: [string, string][] };
const h = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const gon = (t: string) => t.replace(/ \| (App )?The Tutors$/, '');
export function TrangApp({ p, seo, gg, ke = [] }: TrangProps) {
  const x: Partial<Trang> = { ...(D.trang[p] || { t: 'The Tutors' }), ...(seo ? { t: seo[0], ...(seo[1] ? { d: seo[1] } : {}) } : {}), r: gg ? 'index,follow,max-image-preview:large' : 'noindex,follow' };
  const khongJs = gg && seo ? `<h1>${h(gon(seo[0]))}</h1><p>${h(seo[1])}</p><p>Cần bật JavaScript để dùng ứng dụng.</p><ul>${ke.map(([u, t]) => `<li><a href="/${u ? u + '/' : ''}">${h(gon(t))}</a></li>`).join('')}<li><a href="https://thetutors.edu.vn/">Web giới thiệu The Tutors</a></li></ul>` : 'Cần bật JavaScript để dùng ứng dụng.';
  return <><Dau x={x} css={['app']} app /><Than html={
    `<div id="app"><div class="boot brand-logo" aria-busy="true"><img class="lg-light" src="/assets/logo.png?v=${V}" alt="The Tutors" width="160" height="82"></div><noscript>${khongJs}</noscript></div>`
    + (seo ? '<script>window.ITTS_TT={p:location.pathname,t:document.title}</script>' : '') + (p === '' ? `<template id="man-dau">${D.manDau}</template>` : '') + `<script>if(window.top===window||${p === '' ? 'false' : 'true'})window.ITTS_GOC='/'</script>${LAI}<script>${D.som}</script>${FONTJS}<script src="/content-data.js"></script>${goi('hv')}`} /></>;
}
export function TrangQuanTri({ mentor }: { mentor?: boolean }) {
  const x = mentor ? { t: 'Cổng Mentor · The Tutors', d: 'Cổng Mentor The Tutors: điều hành buổi Mentor qua Zoom, học viên đã gặp, báo sự cố.', r: 'noindex, nofollow' } : { t: 'Quản trị · The Tutors', r: 'noindex, nofollow' };
  return <><Dau x={x} css={['app', 'admin', 'studio']} /><Than html={
    `<div id="admin"><p style="margin:40vh 0 0;text-align:center;font:600 17px/1.5 Lexend,system-ui,sans-serif;color:#5B6472" role="status">Đang mở ${mentor ? 'Cổng Mentor' : 'trang quản trị'}…</p><noscript>Cần bật JavaScript để dùng trang quản trị.</noscript></div>`
    + `<script>document.body.className='qtr';window.ITTS_GOC='/'</script>${LAI}${FONTJS}${goi(mentor ? 'co-mentor' : 'co-qt')}`
    /* Trang quản trị: khach/kho.ts tải bản mới nhất từ database (khóa, bài, đề, nháp chung) rồi mới nạp mã. Cổng Mentor chỉ cần nội dung đã xuất bản, không qua bộ đệm */
    + (mentor ? `<script>document.write('<script src="/content-data.js?t='+Date.now()+'"><\\/script>')</script>` + ['hv', 'hoc', 'sau', 'react', 'admin'].map(goi).join('') : `<script>ITTS_KHO.mo(['app','admin'].map(function(n){return '/goi/'+n+'-${V}.js'}))</script>`)} /></>;
}
