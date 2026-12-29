import { theDau } from '../../../lib/trang';
import { AppHocVien } from '../../../thanh-phan/AppHocVien';

export const generateMetadata = () => theDau('ho-so');
export default function HoSo() { return <AppHocVien p="ho-so" />; }
