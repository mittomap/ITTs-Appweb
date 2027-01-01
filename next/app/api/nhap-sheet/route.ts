import { createHmac, timingSafeEqual } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import { laQuanTri } from '../../../lib/may-chu/chung';
import { nhap } from '../../../lib/may-chu/nhap';

/* Nhận dữ liệu từ Google Sheet của bản đội ngũ thử (scripts/apps-script/chuyen.gs). Chỉ máy chủ thử có biến NHAP_SHEET=1 mới mở cửa này: mỗi lượt nhận XÓA dữ liệu cũ rồi nhập lại từ đầu.
   viec=goi (kèm key = MENTOR_KEY, che = thu | that): bảo Sheet gửi. viec=hoi: Sheet hỏi n có thật không. viec=nhan: thân là JSON nén gzip. Chỉ trả số dòng, không trả dữ liệu. */
export const dynamic = 'force-dynamic';
export const maxDuration = 300;
const SHEET = process.env.SHEET_API || 'https://script.google.com/macros/s/AKfycbyb1NDmhkjAStIghZ2erJeifrQPQtnjHZua6WvPskKqfblc41vWR8cm_XHBYREFnGvUlg/exec';
const tra = (o: object) => Response.json(o, { headers: { 'Cache-Control': 'no-store' } });
const ky = (s: string) => createHmac('sha256', process.env.MENTOR_KEY || '').update('nhap-sheet|' + s).digest('hex');
function dung(n: string) {
  const m = /^((?:thu|that)\.(\d{13}))\.([0-9a-f]{64})$/.exec(n), tuoi = m ? Date.now() - Number(m[2]) : -1;
  return !!m && tuoi >= 0 && tuoi < 6e5 && timingSafeEqual(Buffer.from(m[3]), Buffer.from(ky(m[1])));
}
export async function POST(req: Request) {
  if (process.env.NHAP_SHEET !== '1' || (process.env.MENTOR_KEY || '').length < 8) return tra({ ok: false, error: 'action' });
  const u = new URL(req.url).searchParams;
  if (u.get('viec') === 'nhan') {
    if (!dung(u.get('n') || '')) return tra({ ok: false, error: 'key' });
    try { const f = JSON.parse(gunzipSync(Buffer.from(await req.arrayBuffer()), { maxOutputLength: 2e8 }).toString('utf8')); return tra({ ok: true, bang: await nhap(f, true) }); }
    catch (e: any) { console.error('nhap-sheet', e?.code || '', e?.message); return tra({ ok: false, error: 'data', ct: String(e?.message || '').slice(0, 300) }); }
  }
  const p = new URLSearchParams(await req.text());
  if (p.get('viec') === 'hoi') return tra({ ok: dung(p.get('n') || '') });
  if (p.get('viec') !== 'goi') return tra({ ok: false, error: 'action' });
  if (!laQuanTri(p.get('key'))) { await new Promise((ok) => setTimeout(ok, 1200)); return tra({ ok: false, error: 'key' }); }
  const che = p.get('che') === 'that' ? 'that' : 'thu', s = `${che}.${Date.now()}`;
  try { return tra(await (await fetch(SHEET, { method: 'POST', body: new URLSearchParams({ action: 'mentor_chuyen', che, n: `${s}.${ky(s)}` }), signal: AbortSignal.timeout(280000) })).json()); }
  catch (e: any) { return tra({ ok: false, error: 'net', ct: String(e?.message || '').slice(0, 200) }); }
}
