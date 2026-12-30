import { V } from '../lib/trang';

/* Mảnh chung của app học viên, trang quản trị, Cổng Mentor. Script để nguyên thứ tự, chạy lúc trình duyệt đọc trang, không chờ React của Next */
export const Ma = ({ js }: { js: string }) => <script dangerouslySetInnerHTML={{ __html: js }} />;
export const Goi = ({ ten }: { ten: string }) => <script data-chinh="1" src={`/goi/${ten}-${V}.js`} />;
export const Kieu = ({ ten }: { ten: string[] }) => ten.map((c) => <link key={c} rel="stylesheet" href={`/goi/${c}-${V}.css`} precedence="app" />);

/* Gói mã của app lỗi (vừa có bản mới, file cũ đã mất) thì tải lại trang, mỗi phút nhiều nhất một lần.
   Mã của Next (/_next) lỗi, hoặc 8 giây sau khi gói màn đã tới mà React của Next chưa tới (NoiReact.tsx), thì nạp React dự phòng: app không phụ thuộc mã của Next để chạy */
const LAI = `(function(){var loi=0,dang=0,n=0;addEventListener('error',function(e){var s=e.target;if(!s||s.tagName!=='SCRIPT')return;if(/^\\/_next\\//.test(s.getAttribute('src')||''))loi=1;else if(s.dataset.chinh){var k='itts-lai',c=0;try{c=+sessionStorage.getItem(k)||0;sessionStorage.setItem(k,Date.now())}catch(x){c=/[?&]r=/.test(location.search)?Date.now():0}if(Date.now()-c>6e4)location.replace(location.pathname+'?r='+Date.now()+location.hash)}},true);
var t=setInterval(function(){if(window.ITTS_REACT)return clearInterval(t);if(!window.ITTS_CHO_REACT||dang||++n<(loi?1:32))return;dang=1;var s=document.createElement('script');s.src='/goi/react-g-${V}.js';s.onerror=function(){s.remove();dang=n=0;window.ITTS_CHO_REACT=null;window.App&&App.goiHong&&App.goiHong('react')};document.head.appendChild(s)},250)})()`;
/* React nhận trang mà thấy lệch thì dựng lại cả trang, #app thành khung trống. Đặt lại đúng khung app đang chạy */
const GIU_APP = `(function(){var g;new MutationObserver(function(){var a=document.querySelector('#app,#admin');if(!a||a===g)return;if(g&&!g.isConnected)a.replaceWith(g);else if(!g)g=a}).observe(document,{childList:true,subtree:true})})()`;
const FONT = `(function(){var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;700;800&display=swap';document.head.appendChild(l)})()`;
/* Chuyển trang trong app, nút Quay lại do src/js/duong-dan.js giữ (dùng chung với bản GitHub Pages, chạy được khi mất mạng). Next chỉ lo trang mở đầu:
   không cho bộ chuyển trang của Next ghi đè history, và không để nó tải lại trang khi Quay lại một mục do app thêm. Gỡ đoạn này khi các màn chuyển sang <Link> */
/* App đặt tiêu đề (document.title: thay nút chữ) trước khi Next nhận trang; lúc nhận, React sửa chữ hoặc chèn thẻ title lúc dựng: giữ tiêu đề app vừa đặt */
const TIEU_DE = `(function(){var l=document.title;new MutationObserver(function(m){var n=0;m.forEach(function(r){if(r.type==='characterData'||r.target.nodeName!=='TITLE')n=1;else if(r.addedNodes.length)l=r.addedNodes[0].data});if(n&&document.title!==l)document.title=l}).observe(document.head,{childList:true,subtree:true,characterData:true})})()`;
const LICH_SU = `(function(){var H=history;['pushState','replaceState'].forEach(function(n){var bo=function(f){return function(s,t,u){if(!(s&&s.__NA))return f.call(H,s,t,u)}},g=bo(H[n]);Object.defineProperty(H,n,{configurable:true,get:function(){return g},set:function(m){if(String(m).indexOf('__NA')<0)g=bo(m)}})});addEventListener('popstate',function(e){Object.defineProperty(e,'state',{value:null})},true)})()`;
export const DauTrang = () => <><Ma js={LICH_SU} />
      <Ma js={TIEU_DE} /><Ma js={GIU_APP} /></>;
export const Lai = () => <Ma js={LAI} />; /* đầu <head>, trước mã của Next (app/layout.tsx) */
export const Font = () => <Ma js={FONT} />;
