import { conCua, theDau } from '../../../../lib/trang';
import { AppHocVien } from '../../../../thanh-phan/AppHocVien';

type P = { params: Promise<{ khoa: string }> };
export const generateStaticParams = () => conCua('kiem-tra-dau-vao').map((khoa) => ({ khoa }));
export const generateMetadata = async ({ params }: P) => { const { khoa } = await params; return theDau(`kiem-tra-dau-vao/${khoa}`); };
export default async function KiemTraDauVaoMot({ params }: P) { const { khoa } = await params; return <AppHocVien p={`kiem-tra-dau-vao/${khoa}`} />; }
