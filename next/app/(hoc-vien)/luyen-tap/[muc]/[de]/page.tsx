import { conCua, D, theDau } from '../../../../../lib/trang';
import { AppHocVien } from '../../../../../thanh-phan/AppHocVien';

type P = { params: Promise<{ muc: string; de: string }> };
const MUC = [...new Set(Object.keys(D.trang).map((p) => p.split('/')).filter((x) => x[0] === 'luyen-tap' && x.length === 3).map((x) => x[1]))]; /* doc, nghe, viet, noi, tong-hop */
export const generateStaticParams = () => MUC.flatMap((muc) => conCua('luyen-tap/' + muc).map((de) => ({ muc, de })));
export const generateMetadata = async ({ params }: P) => { const { muc, de } = await params; return theDau(`luyen-tap/${muc}/${de}`); };
export default async function LuyenTapMotDe({ params }: P) { const { muc, de } = await params; return <AppHocVien p={`luyen-tap/${muc}/${de}`} />; }
