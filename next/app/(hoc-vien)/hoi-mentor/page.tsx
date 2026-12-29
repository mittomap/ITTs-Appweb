import { theDau } from '../../../lib/trang';
import { AppHocVien } from '../../../thanh-phan/AppHocVien';

export const generateMetadata = () => theDau('hoi-mentor');
export default function HoiMentor() { return <AppHocVien p="hoi-mentor" />; }
