import { theDau } from '../../../../lib/trang';
import { AppHocVien } from '../../../../thanh-phan/AppHocVien';

export const generateMetadata = () => theDau('thanh-vien-dac-biet/truong-nhom');
export default function TruongNhom() { return <AppHocVien p="thanh-vien-dac-biet/truong-nhom" />; }
