import { theDau } from '../../../../lib/trang';
import { AppHocVien } from '../../../../thanh-phan/AppHocVien';

export const generateMetadata = () => theDau('ho-so/ban-dong-hanh');
export default function HoSoBanDongHanh() { return <AppHocVien p="ho-so/ban-dong-hanh" />; }
