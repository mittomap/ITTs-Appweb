import { theDau } from '../../../lib/trang';
import { AppHocVien } from '../../../thanh-phan/AppHocVien';

export const generateMetadata = () => theDau('khoa-hoc');
export default function KhoaHoc() { return <AppHocVien p="khoa-hoc" />; }
