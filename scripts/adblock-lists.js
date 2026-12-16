/* Làm mới scripts/fixtures/adblock-generic.txt: quy tắc ẩn chung (##bộ-chọn, không gắn tên miền) của các danh sách chặn quảng cáo
   phổ biến ở Việt Nam. smoke-test.js nạp file này vào app, trang quản trị, Cổng Mentor để chắc không nút nào bị ẩn (docs/10 mục 15).
   Chạy: node scripts/adblock-lists.js  (cần mạng tới raw.githubusercontent.com) */
const fs = require('fs'), path = require('path');
const LISTS = [
  'https://raw.githubusercontent.com/easylist/easylist/master/easylist/easylist_general_hide.txt', /* EasyList: mặc định của AdBlock, ABP, uBlock */
  'https://raw.githubusercontent.com/abpvn/abpvn/master/filter/abpvn.txt', /* ABPVN: danh sách tiếng Việt */
  'https://raw.githubusercontent.com/AdguardTeam/AdguardFilters/master/BaseFilter/sections/general_elemhide.txt', /* AdGuard Base */
  'https://raw.githubusercontent.com/easylist/easylist/master/fanboy-addon/fanboy_annoyance_general_hide.txt', /* Fanboy Annoyance (popup, cookie) */
  'https://raw.githubusercontent.com/uBlockOrigin/uAssets/master/filters/filters.txt', /* uBlock filters */
];
(async () => {
  const all = new Set();
  for (const u of LISTS) { const t = await (await fetch(u)).text(); let n = 0;
    for (const l of t.split('\n')) if (l.startsWith('##') && !/:-abp-|:has-text|:xpath|:upward|:remove|:style|:matches-/.test(l)) { all.add(l.slice(2).trim()); n++; }
    console.log(n + ' quy tắc  ' + u); }
  fs.writeFileSync(path.join(__dirname, 'fixtures', 'adblock-generic.txt'), [...all].sort().join('\n') + '\n');
  console.log('tổng ' + all.size + ' quy tắc');
})();
