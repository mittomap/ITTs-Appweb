import { theDau } from '../../../../lib/trang';
import { AppHocVien } from '../../../../thanh-phan/AppHocVien';

export const generateMetadata = () => theDau('dang-ky-thi/moi');
export default function DangKyThiMoi() { return <AppHocVien p="dang-ky-thi/moi" />; }
