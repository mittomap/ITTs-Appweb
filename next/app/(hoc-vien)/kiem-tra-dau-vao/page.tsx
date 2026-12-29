import { theDau } from '../../../lib/trang';
import { AppHocVien } from '../../../thanh-phan/AppHocVien';

export const generateMetadata = () => theDau('kiem-tra-dau-vao');
export default function KiemTraDauVao() { return <AppHocVien p="kiem-tra-dau-vao" />; }
