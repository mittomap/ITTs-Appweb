import { theDau } from '../../../lib/trang';
import { AppHocVien } from '../../../thanh-phan/AppHocVien';

export const generateMetadata = () => theDau('luyen-tap');
export default function LuyenTap() { return <AppHocVien p="luyen-tap" />; }
