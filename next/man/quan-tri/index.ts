/* Trang quản trị và Cổng Mentor (gói src/admin/man-qt.js, nạp trước src/admin/admin.js).
   admin.js chọn trang theo địa chỉ rồi gọi hàm vẽ ở A.qtrMan, đưa kết quả cho A.qtrVe */
import { FPREVIEW, editPage, multiPage } from './o-nhap';
import { admLogin, shell } from './khung';
import { mentorTeam } from './mentor-admin';
import { mpHome, mpIssue, mpLogin, mpStud } from './mentor-cong';
import { mentorQ } from './mentor-phong';
import { A } from './nen';
import { gan, ve } from './goc';
import { kho } from './kho';
import * as trang from './trang';
import { page as baiNop } from './bai-nop';
import { page as dangKyThi } from './dang-ky-thi';
import { page as doLuong } from './do-luong';
import { page as don } from './don-chuyen-khoan';
import { hocVien, hocVienXem } from './hoc-vien';
import { chiXem, choDuyet, khongQuyen, nhanVien, nhanVienQuyen } from './nhan-vien';
import { page as moBan } from './mo-ban';
import { soan, soanBang, soanChuyen, soanDan, soanHop, soanLoi, soanNhap } from './soan';
import { soanDanDoan, soanLayMoc, soanVideo } from './soan-video';
import { maGioiThieu } from './ma-gioi-thieu';
import { taiTro } from './tai-tro';
import { page as troLy, pageQ as troLyHoi } from './tro-ly';

A.qtrMan = {
  ...trang,
  hocVien,
  hocVienXem,
  nhanVien,
  nhanVienQuyen,
  chiXem,
  choDuyet,
  khongQuyen,
  FPREVIEW,
  editPage,
  multiPage,
  admLogin,
  shell,
  mentorTeam,
  mpHome,
  mpIssue,
  mpLogin,
  mpStud,
  mentorQ,
  baiNop,
  dangKyThi,
  kho,
  doLuong,
  don,
  moBan,
  taiTro,
  maGioiThieu,
  troLy,
  troLyHoi,
  soan,
  soanBang,
  soanChuyen,
  soanDan,
  soanDanDoan,
  soanHop,
  soanLayMoc,
  soanLoi,
  soanNhap,
  soanVideo,
};
A.qtrVe = ve;
A.qtrGan = gan;
