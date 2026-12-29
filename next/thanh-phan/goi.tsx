import { V } from '../lib/trang';

/* Mảnh chung của app học viên, trang quản trị, Cổng Mentor. Script để nguyên thứ tự, chạy lúc trình duyệt đọc trang, không chờ React của Next */
export const Ma = ({ js }: { js: string }) => <script dangerouslySetInnerHTML={{ __html: js }} />;
export const Goi = ({ ten }: { ten: string }) => <script data-chinh="1" src={`/goi/${ten}-${V}.js`} />;
export const Kieu = ({ ten }: { ten: string[] }) => ten.map((c) => <link key={c} rel="stylesheet" href={`/goi/${c}-${V}.css`} precedence="app" />);

/* Gói mã lỗi (vừa có bản mới, file cũ đã mất) thì tải lại trang một lần */
const LAI = `addEventListener('error',function(e){var s=e.target;if(s&&s.tagName==='SCRIPT'&&(s.dataset.chinh||/^\\/_next\\//.test(s.getAttribute('src')||''))&&!/[?&]r=/.test(location.search))location.replace(location.pathname+'?r='+Date.now()+location.hash)},true)`;
const FONT = `(function(){var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700&display=swap';document.head.appendChild(l)})()`;
/* Chuyển trang trong app, nút Quay lại do src/js/duong-dan.js giữ (dùng chung với bản GitHub Pages, chạy được khi mất mạng). Next chỉ lo trang mở đầu:
   không cho bộ chuyển trang của Next ghi đè history, và không để nó tải lại trang khi Quay lại một mục do app thêm. Gỡ đoạn này khi các màn chuyển sang <Link> */
/* App đặt tiêu đề (document.title: thay nút chữ) trước khi Next nhận trang; lúc nhận, React sửa chữ hoặc chèn thẻ title lúc dựng: giữ tiêu đề app vừa đặt */
const TIEU_DE = `(function(){var l=document.title;new MutationObserver(function(m){var n=0;m.forEach(function(r){if(r.type==='characterData'||r.target.nodeName!=='TITLE')n=1;else if(r.addedNodes.length)l=r.addedNodes[0].data});if(n&&document.title!==l)document.title=l}).observe(document.head,{childList:true,subtree:true,characterData:true})})()`;
const LICH_SU = `(function(){var H=history;['pushState','replaceState'].forEach(function(n){var bo=function(f){return function(s,t,u){if(!(s&&s.__NA))return f.call(H,s,t,u)}},g=bo(H[n]);Object.defineProperty(H,n,{configurable:true,get:function(){return g},set:function(m){if(String(m).indexOf('__NA')<0)g=bo(m)}})});addEventListener('popstate',function(e){Object.defineProperty(e,'state',{value:null})},true)})()`;
export const DauTrang = () => <><Ma js={LICH_SU} />
      <Ma js={TIEU_DE} /><Ma js={LAI} /></>;
export const Font = () => <Ma js={FONT} />;
