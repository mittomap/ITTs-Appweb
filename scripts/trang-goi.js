/* Dựng index.html, mentor.html (không vào git) từ dev.html, admin.html, trỏ tới các gói dist/<tên>-<V>.js (gọi từ scripts/build.sh sau chia-goi.js).
   node scripts/trang-goi.js <V>
   index.html có sẵn HTML của màn mở đầu cho khách (src/man-dau.json, do scripts/man-dau.js chụp từ app thật): khách thấy chữ và nút ngay khi CSS tới,
   không phải chờ JS. JS tới thì vẽ đè bản thật; nút bấm sớm được nhớ lại và bấm giúp (window.__bamSom, xem app.js). */
const fs = require('fs'), path = require('path'), GOC = path.join(__dirname, '..'), V = process.argv[2], R = (f) => fs.readFileSync(path.join(GOC, f), 'utf8');
const LAI = `onerror="if(!/[?&]r=/.test(location.search))location.replace(location.pathname+'?r='+Date.now()+location.hash)"`;
const tag = (n) => `<script src="dist/${n}-${V}.js?v=${V}" ${LAI}></script>`;
const cat = (html, re, moi) => { let xong = false; const L = html.split('\n').filter((l) => { if (!re.test(l)) return true; return false; }), at = html.split('\n').findIndex((l) => re.test(l)); L.splice(at, 0, ...moi); xong = at >= 0; if (!xong) { console.error('trang-goi.js: không thấy ' + re); process.exit(1); } return L.join('\n'); };

const MD = fs.existsSync(path.join(GOC, 'src/man-dau.json')) ? JSON.parse(R('src/man-dau.json')) : { zoom: '1', rong: false, html: '' }, ZOOM = MD.zoom, RONG = MD.rong, manDau = (V) => MD.html.replace(/assets\/logo\.png/g, 'assets/logo.png?v=' + V)
  .replace(/ poster="[^"]*"/g, ((n) => (x) => (n++ ? '' : x))(0)); /* ảnh của các video dưới màn hình đầu: để app nạp sau, khỏi tranh mạng với JS */
/* Chạy trước mọi gói: (1) khách mới mở trang đầu thì hiện màn mở đầu có sẵn; (2) mở thẳng link bài học, đề thi thì tải gói cần ngay, song song với gói mở đầu.
   Điều kiện khách giống src/js/auth.js. Khung chặn script viết trong HTML thì bỏ qua đoạn này, app vẫn chạy, chỉ chậm hơn. itts-co-chu-k: cỡ chữ đã chọn, src/js/co-chu.js */
const som = (GOI) => `<script>(function(){try{var L=location,h=L.hash,s=sessionStorage.getItem('itts-login'),d=document,b=d.querySelector('base'),B=b?new URL(b.href).pathname:L.pathname.replace(/[^\\/]*$/,''),G=${JSON.stringify(GOI)};if(h.indexOf('#/')<0){h=L.pathname.indexOf(B)?'':L.pathname.slice(B.length).replace(/(index\\.html)?$/,'').replace(/\\/+$/,'');h='#/'+h}/* địa chỉ không dấu # (src/js/duong-dan.js) */if(s==null)s=localStorage.getItem('itts-login-last');if(s==='demo'&&!sessionStorage.getItem('itts-demo-tab')&&!navigator.webdriver)s='';/* demo không nhớ sang tab mới */if(s==null&&navigator.webdriver&&!/\\.edu\\.vn$/.test(L.hostname))s='admin';
var t=d.getElementById('man-dau');if(t&&!s&&/^(#\\/?)?$/.test(h.split('?')[0])&&!/[?&]pv=/.test(location.search)){d.getElementById('app').innerHTML=t.innerHTML;${ZOOM === '1' && !RONG ? '' : `if(matchMedia('(min-width:1024px)').matches)d.documentElement.style.zoom=${RONG ? `function(r,t){t=outerHeight-innerHeight*r;r=r>1.03&&(t>=60||Math.abs(t)<=4)?r:1;t=Math.min(2,Math.round(Math.min(innerWidth*r/1680,innerHeight*r/860)*${+ZOOM < 0.9 ? ZOOM / 0.9 : Math.max(1, +ZOOM)}*100)/100);r=Math.max(${ZOOM},t);${+ZOOM > 0.9 && +ZOOM <= 1 ? `t=Math.min(1,Math.max(.9,t)/r);d.documentElement.style.setProperty('--vk',(t-(1-t)*.15).toFixed(4));` : ''}return r}(outerWidth/innerWidth||1)` : `'${ZOOM}'`};`}try{var ck=+localStorage.getItem('itts-co-chu-k');if(ck>=.9&&ck<=1.5)d.documentElement.style.zoom=Math.round((+d.documentElement.style.zoom||1)*ck*100)/100}catch(e){}d.addEventListener('click',window.__bamNghe=function(e){var b=e.target.closest&&e.target.closest('button');if(!b)return;window.__bamSom=[].indexOf.call(d.querySelectorAll('#app button'),b);window.__bamLa=JSON.stringify(b.dataset);b.style.opacity='.6'},true)}
var m=h.match(/^#\\/khoa-hoc\\/([\\w-]+)\\/buoi-/),k=m?['hoc','react','man',m[1]==='vstep-b1ft'?'main':m[1]]:/^#\\/(luyen-tap|thi-thu)/.test(h)?['hoc','sau','de','react','man']:/^#\\/(tien-do|ho-so|module|dang-ky-thi|bai-giao|hoi-mentor|cau-mau)/.test(h)?['hoc','sau','react','man']:/^#\\/lo-trinh/.test(h)?['hoc','sau','react']:/^(#\\/?)?$|^#\\/(tu-van|hoc-thu|khoa-hoc|chon-lo-trinh|kiem-tra|gio-hang|thanh-toan)/.test(h)?['react']:['hoc','sau','react','man'];
k.forEach(function(x){if(!G[x])return;var l=d.createElement('link');l.rel='preload';l.as='script';l.href=G[x];d.head.appendChild(l)})}catch(e){}})()</script>`;
module.exports = { manDau, som };
if (require.main !== module) return; /* bản Next (next/scripts/chuan-bi.mjs) chỉ lấy hai mảnh trên */
const dau = manDau(V);
/* Tên các gói nằm ngay đầu gói mở đầu (build.sh ghi vào) */
const GOI = JSON.parse((R(`dist/hv-${V}.js`).match(/window\.ITTS_GOI\s*=\s*(\{[^}]*\})/) || [])[1].replace(/([{,])\s*("?)([\w-]+)\2\s*:/g, '$1"$3":'));
/* dist/app-<V>.css đã gộp sẵn tien-ich.css (lớp Tailwind) */
const css = (h) => h.replace(/<link rel="stylesheet" href="src\/css\/tien-ich\.css[^>]*>\n/, '').replace(/src\/css\/app\.css\?v=\d+/g, `dist/app-${V}.css?v=${V}`);
let idx = css(cat(R('dev.html'), /<script src="src\/js\//, [tag('hv').replace('<script', '<script fetchpriority="high"')]));
idx = idx.replace(/<script src="content-data\.js/, () => (dau ? `<template id="man-dau">${dau}</template>\n` : '') + som(GOI) + '\n<script src="content-data.js');
fs.writeFileSync(path.join(GOC, 'index.html'), idx);

/* Cổng Mentor = trang quản trị chạy ở chế độ Mentor (src/admin/flag-mentor.js). Mentor không soạn bài nên chỉ nạp gói mở đầu + gói mã sau + mã quản trị đã nén,
   không nạp nội dung bài học, đề thi (chỉ có khung) */
let mt = R('admin.html').replace('src/admin/flag.js', 'src/admin/flag-mentor.js').replace(/<title>[^<]*<\/title>/, '<title>Cổng Mentor · The Tutors</title>')
  .replace(/(<meta name="robots"[^>]*>)/, '$1\n<meta name="description" content="Cổng Mentor The Tutors: điều hành buổi Mentor qua Zoom, học viên đã gặp, báo sự cố.">');
mt = cat(mt, /<script src="dist\/app-/, [tag('hv'), tag('hoc'), tag('sau'), tag('react')]);
mt = cat(mt, /<script src="src\/admin\/(?!flag|guard)/, [tag('admin')]);
/* Màn chờ ở chính giữa màn hình, như next/thanh-phan/AppQuanTri.tsx (CHO) */
mt = mt.replace('<div id="admin">', '<div id="admin"><p style="position:fixed;inset:0;margin:auto;height:fit-content;padding:0 24px;text-align:center;font:600 17px/1.5 Plus Jakarta Sans,system-ui,sans-serif;color:#5B6472" role="status">Đang mở Cổng Mentor…</p>');
fs.writeFileSync(path.join(GOC, 'mentor.html'), mt);
