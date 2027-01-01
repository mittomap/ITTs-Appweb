/* Gộp mã mới vào dự án Apps Script của Sheet "ITTs - App data" (dùng trong GitHub Action apps-script.yml).
   node scripts/apps-script/sync.js <thư mục clasp pull> <mentor.gs mới> <file nhận form mới>
   - mentor.gs: thay bằng bản trong repo app.
   - File nhận form (file .gs còn lại có doPost và HEADERS): thay bằng bản trong repo web, nhưng giữ giá trị
     ADMIN_KEY và NOTIFY_EMAIL anh đã điền trong Apps Script (repo để trống hai dòng này). Không in giá trị ra log.
   In "changed" hoặc "same" để workflow biết có cần đẩy lên và triển khai lại không. */
const fs = require('fs');
const path = require('path');
const [dir, mentorNew, formNew] = process.argv.slice(2);
if (!dir || !mentorNew || !formNew) { console.error('Thiếu tham số'); process.exit(2); }

const files = fs.readdirSync(dir).filter((f) => f.endsWith('.gs'));
const read = (f) => fs.readFileSync(path.join(dir, f), 'utf8');
let changed = false;
const put = (f, s) => { const p = path.join(dir, f); const old = fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null; if (old !== s) { fs.writeFileSync(p, s); changed = true; console.error('Cập nhật ' + f); } else console.error('Giữ nguyên ' + f); };

/* mentor.gs */
const mentorFile = files.find((f) => /^mentor\.gs$/i.test(f)) || 'mentor.gs';
put(mentorFile, fs.readFileSync(mentorNew, 'utf8'));

/* afi.gs (tài trợ thành viên, luồng [afi]): nằm cạnh mentor.gs trong repo app */
const afiNew = path.join(path.dirname(mentorNew), 'afi.gs');
if (fs.existsSync(afiNew)) put(files.find((f) => /^afi\.gs$/i.test(f)) || 'afi.gs', fs.readFileSync(afiNew, 'utf8'));
/* afi-luat.gs (luật tài trợ, afi.gs gọi) */
const luatNew = path.join(path.dirname(mentorNew), 'afi-luat.gs');
if (fs.existsSync(luatNew)) put(files.find((f) => /^afi-luat\.gs$/i.test(f)) || 'afi-luat.gs', fs.readFileSync(luatNew, 'utf8'));
/* bai.gs (tài liệu, bài giao cuối buổi) */
const baiNew = path.join(path.dirname(mentorNew), 'bai.gs');
if (fs.existsSync(baiNew)) put(files.find((f) => /^bai\.gs$/i.test(f)) || 'bai.gs', fs.readFileSync(baiNew, 'utf8'));
/* hoi.gs (câu trợ lý bé chưa trả lời được) */
const hoiNew = path.join(path.dirname(mentorNew), 'hoi.gs');
if (fs.existsSync(hoiNew)) put(files.find((f) => /^hoi\.gs$/i.test(f)) || 'hoi.gs', fs.readFileSync(hoiNew, 'utf8'));
/* order.gs (đơn chuyển khoản QR, luồng bán): cùng chỗ */
const ordNew = path.join(path.dirname(mentorNew), 'order.gs');
if (fs.existsSync(ordNew)) put(files.find((f) => /^order\.gs$/i.test(f)) || 'order.gs', fs.readFileSync(ordNew, 'utf8'));

/* tk.gs (tài khoản học viên): cùng chỗ */
const tkNew = path.join(path.dirname(mentorNew), 'tk.gs');
if (fs.existsSync(tkNew)) put(files.find((f) => /^tk\.gs$/i.test(f)) || 'tk.gs', fs.readFileSync(tkNew, 'utf8'));
/* ma.gs (mã giới thiệu nhập lúc tạo tài khoản): cùng chỗ */
const maNew = path.join(path.dirname(mentorNew), 'ma.gs');
if (fs.existsSync(maNew)) put(files.find((f) => /^ma\.gs$/i.test(f)) || 'ma.gs', fs.readFileSync(maNew, 'utf8'));
/* nv.gs (nhân viên theo vai trò): cùng chỗ */
const nvNew = path.join(path.dirname(mentorNew), 'nv.gs');
if (fs.existsSync(nvNew)) put(files.find((f) => /^nv\.gs$/i.test(f)) || 'nv.gs', fs.readFileSync(nvNew, 'utf8'));

/* thi.gs (đăng ký thi): cùng chỗ */
const thiNew = path.join(path.dirname(mentorNew), 'thi.gs');
if (fs.existsSync(thiNew)) put(files.find((f) => /^thi\.gs$/i.test(f)) || 'thi.gs', fs.readFileSync(thiNew, 'utf8'));

/* chuyen.gs (chuyển dữ liệu sang máy chủ thử trên Vercel): cùng chỗ */
const chNew = path.join(path.dirname(mentorNew), 'chuyen.gs');
if (fs.existsSync(chNew)) put(files.find((f) => /^chuyen\.gs$/i.test(f)) || 'chuyen.gs', fs.readFileSync(chNew, 'utf8'));

/* File nhận form */
const formFile = files.find((f) => f !== mentorFile && !/^(afi|afi-luat|bai|order|hoi|tk|ma|nv|thi|chuyen)\.gs$/i.test(f) && /function\s+doPost/.test(read(f)) && /HEADERS/.test(read(f)));
if (!formFile) { console.error('Không thấy file nhận form trong dự án Apps Script, bỏ qua file này.'); }
else {
  const cur = read(formFile);
  let next = fs.readFileSync(formNew, 'utf8');
  /* Giữ giá trị đang điền trong Apps Script cho các dòng var X = '...'; */
  for (const name of ['ADMIN_KEY', 'NOTIFY_EMAIL']) {
    const re = new RegExp("var\\s+" + name + "\\s*=\\s*'([^'\\n]*)'");
    const m = cur.match(re);
    if (m && m[1]) next = next.replace(re, () => "var " + name + " = '" + m[1] + "'");
  }
  put(formFile, next);
}
console.log(changed ? 'changed' : 'same');
