import { conCua, theDau } from '../../../../lib/trang';
import { AppHocVien } from '../../../../thanh-phan/AppHocVien';

type P = { params: Promise<{ muc: string }> };
export const generateStaticParams = () => conCua('luyen-tap').map((muc) => ({ muc }));
export const generateMetadata = async ({ params }: P) => { const { muc } = await params; return theDau(`luyen-tap/${muc}`); };
export default async function LuyenTapMot({ params }: P) { const { muc } = await params; return <AppHocVien p={`luyen-tap/${muc}`} />; }
