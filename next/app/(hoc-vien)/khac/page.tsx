import { theDau } from '../../../lib/trang';
import { AppHocVien } from '../../../thanh-phan/AppHocVien';

/* Địa chỉ sâu không có trang riêng (bài học, đơn hàng, voucher): next.config.ts chuyển về đây, app tự mở đúng màn theo địa chỉ */
export const generateMetadata = () => theDau('khac');
export default function Khac() { return <AppHocVien p="khac" />; }
