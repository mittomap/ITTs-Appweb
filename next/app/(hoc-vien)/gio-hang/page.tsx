import { theDau } from '../../../lib/trang';
import { AppHocVien } from '../../../thanh-phan/AppHocVien';

export const generateMetadata = () => theDau('gio-hang');
export default function GioHang() { return <AppHocVien p="gio-hang" />; }
