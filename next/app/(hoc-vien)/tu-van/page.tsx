import { theDau } from '../../../lib/trang';
import { AppHocVien } from '../../../thanh-phan/AppHocVien';

export const generateMetadata = () => theDau('tu-van');
export default function TuVan() { return <AppHocVien p="tu-van" />; }
