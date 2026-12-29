import { theDau } from '../../../lib/trang';
import { AppHocVien } from '../../../thanh-phan/AppHocVien';

export const generateMetadata = () => theDau('thanh-vien-dac-biet');
export default function ThanhVienDacBiet() { return <AppHocVien p="thanh-vien-dac-biet" />; }
