import { theDau } from '../../../lib/trang';
import { AppHocVien } from '../../../thanh-phan/AppHocVien';

export const generateMetadata = () => theDau('dang-ky-thi');
export default function DangKyThi() { return <AppHocVien p="dang-ky-thi" />; }
