import { conCua, theDau } from '../../../../lib/trang';
import { AppHocVien } from '../../../../thanh-phan/AppHocVien';

type P = { params: Promise<{ khoa: string }> };
export const generateStaticParams = () => conCua('chon-lo-trinh').map((khoa) => ({ khoa }));
export const generateMetadata = async ({ params }: P) => { const { khoa } = await params; return theDau(`chon-lo-trinh/${khoa}`); };
export default async function ChonLoTrinhMot({ params }: P) { const { khoa } = await params; return <AppHocVien p={`chon-lo-trinh/${khoa}`} />; }
