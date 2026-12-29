import { conCua, theDau } from '../../../../lib/trang';
import { AppHocVien } from '../../../../thanh-phan/AppHocVien';

type P = { params: Promise<{ ten: string }> };
export const generateStaticParams = () => conCua('module').map((ten) => ({ ten }));
export const generateMetadata = async ({ params }: P) => { const { ten } = await params; return theDau(`module/${ten}`); };
export default async function ModuleMot({ params }: P) { const { ten } = await params; return <AppHocVien p={`module/${ten}`} />; }
