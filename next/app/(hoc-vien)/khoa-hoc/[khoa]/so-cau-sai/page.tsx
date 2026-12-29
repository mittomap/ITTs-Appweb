import { conCua, theDau } from '../../../../../lib/trang';
import { AppHocVien } from '../../../../../thanh-phan/AppHocVien';

type P = { params: Promise<{ khoa: string }> };
export const generateStaticParams = () => conCua('khoa-hoc', 'so-cau-sai').map((khoa) => ({ khoa }));
export const generateMetadata = async ({ params }: P) => { const { khoa } = await params; return theDau(`khoa-hoc/${khoa}/so-cau-sai`); };
export default async function KhoaHocSoCauSai({ params }: P) { const { khoa } = await params; return <AppHocVien p={`khoa-hoc/${khoa}/so-cau-sai`} />; }
