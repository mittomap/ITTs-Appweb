import { theDau } from '../../../lib/trang';
import { AppHocVien } from '../../../thanh-phan/AppHocVien';

export const generateMetadata = () => theDau('hoc-cung-mentor');
export default function HocCungMentor() { return <AppHocVien p="hoc-cung-mentor" />; }
