import { theDau } from '../../../lib/trang';
import { AppHocVien } from '../../../thanh-phan/AppHocVien';

export const generateMetadata = () => theDau('thanh-toan');
export default function ThanhToan() { return <AppHocVien p="thanh-toan" />; }
