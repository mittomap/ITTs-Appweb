import { theDau } from '../../../lib/trang';
import { AppHocVien } from '../../../thanh-phan/AppHocVien';

export const generateMetadata = () => theDau('thi-thu');
export default function ThiThu() { return <AppHocVien p="thi-thu" />; }
