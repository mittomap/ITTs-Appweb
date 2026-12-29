import { theDau } from '../../../../lib/trang';
import { AppHocVien } from '../../../../thanh-phan/AppHocVien';

export const generateMetadata = () => theDau('ho-so/danh-hieu');
export default function HoSoDanhHieu() { return <AppHocVien p="ho-so/danh-hieu" />; }
