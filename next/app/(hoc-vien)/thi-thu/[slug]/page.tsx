import { conCua, theDau } from '../../../../lib/trang';
import { AppHocVien } from '../../../../thanh-phan/AppHocVien';

type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => conCua('thi-thu').map((slug) => ({ slug }));
export const generateMetadata = async ({ params }: P) => { const { slug } = await params; return theDau(`thi-thu/${slug}`); };
export default async function ThiThuMot({ params }: P) { const { slug } = await params; return <AppHocVien p={`thi-thu/${slug}`} />; }
