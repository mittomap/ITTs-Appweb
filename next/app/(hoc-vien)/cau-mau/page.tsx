import { theDau } from '../../../lib/trang';
import { AppHocVien } from '../../../thanh-phan/AppHocVien';

export const generateMetadata = () => theDau('cau-mau');
export default function CauMau() { return <AppHocVien p="cau-mau" />; }
