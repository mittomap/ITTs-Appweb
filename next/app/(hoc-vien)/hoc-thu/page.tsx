import { theDau } from '../../../lib/trang';
import { AppHocVien } from '../../../thanh-phan/AppHocVien';

export const generateMetadata = () => theDau('hoc-thu');
export default function HocThu() { return <AppHocVien p="hoc-thu" />; }
