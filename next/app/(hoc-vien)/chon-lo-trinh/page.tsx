import { theDau } from '../../../lib/trang';
import { AppHocVien } from '../../../thanh-phan/AppHocVien';

export const generateMetadata = () => theDau('chon-lo-trinh');
export default function ChonLoTrinh() { return <AppHocVien p="chon-lo-trinh" />; }
