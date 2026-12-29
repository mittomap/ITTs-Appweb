import { theDau } from '../../../lib/trang';
import { AppHocVien } from '../../../thanh-phan/AppHocVien';

export const generateMetadata = () => theDau('so-tay');
export default function SoTay() { return <AppHocVien p="so-tay" />; }
