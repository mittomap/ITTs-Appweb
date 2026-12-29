import { theDau } from '../../../lib/trang';
import { AppHocVien } from '../../../thanh-phan/AppHocVien';

export const generateMetadata = () => theDau('lo-trinh');
export default function LoTrinh() { return <AppHocVien p="lo-trinh" />; }
