import { theDau } from '../../../lib/trang';
import { AppHocVien } from '../../../thanh-phan/AppHocVien';

export const generateMetadata = () => theDau('tien-do');
export default function TienDo() { return <AppHocVien p="tien-do" />; }
