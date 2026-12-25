/* Trang quản trị và Cổng Mentor (gói src/admin/man-qt.js, nạp trước src/admin/admin.js).
   admin.js chọn trang theo địa chỉ rồi gọi hàm vẽ ở A.qtrMan, đưa kết quả cho A.qtrVe */
import { FPREVIEW, editPage, multiPage } from './o-nhap';
import { admLogin, shell } from './khung';
import { mentorTeam } from './mentor-admin';
import { mpHome, mpIssue, mpLogin, mpStud } from './mentor-cong';
import { mentorQ } from './mentor-phong';
import { A } from './nen';
import { goVe, ve } from './goc';
import * as trang from './trang';
import { page as baiNop } from './bai-nop';
import { page as dangKyThi } from './dang-ky-thi';
import { page as don } from './don-chuyen-khoan';
import { page as moBan } from './mo-ban';
import { page as troLy, pageQ as troLyHoi } from './tro-ly';

A.qtrMan = {
  ...trang,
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
  don,
  moBan,
  troLy,
  troLyHoi,
};
A.qtrVe = ve;
A.qtrGo = goVe;
