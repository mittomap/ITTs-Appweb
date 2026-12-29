import { theDau } from '../../../lib/trang';
import { AppHocVien } from '../../../thanh-phan/AppHocVien';

export const generateMetadata = () => theDau('bai-giao');
export default function BaiGiao() { return <AppHocVien p="bai-giao" />; }
