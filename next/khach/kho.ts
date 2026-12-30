/* Trang quản trị nối với kho bài trong PostgreSQL. Chạy trước mã app (gói co-qt):
   1. mo(): tải nội dung đang dùng (/content-data.js, /bai/goc-...) và nháp chung của đội (noi_dung_nhap), hòa với phần máy này sửa mà chưa gửi được, ghi vào bản nháp trên máy, rồi mới nạp mã trang quản trị.
   2. doi(): admin.js gọi sau mỗi lần lưu nháp. Mục nào đổi thì gửi riêng mục đó lên máy chủ. Mất mạng thì nháp vẫn nằm trên máy, nối lại được thì gửi tiếp.
   Mốc (itts-kho-moc): s = dấu từng mục lúc máy này khớp máy chủ, v = số bản nháp máy này đang giữ, r = bản xuất bản đang mở. */
import { baiCua, bam, CHINH, ghep, hoa, KHOA_KHO, khoaCoBai, tach, xep, type Muc } from '../lib/may-chu/don-vi';

type Moc = { s: Record<string, string>; v: Record<string, number>; r: number };
type Nhap = { u: string; v: number; by: string; at: number; xoa: boolean; data?: any };
const W = window as any, DK = 'itts-admin-draft', MK = 'itts-kho-moc', LS = localStorage;
const doc = (k: string, d: any) => { try { const v = JSON.parse(LS.getItem(k) || ''); return v && typeof v === 'object' ? v : d; } catch { return d; } };
const khoa = () => LS.getItem('itts-mq-key') || '', ten = () => LS.getItem('itts-adm-ten') || '';
const goi = (act: string, p: Record<string, string>): Promise<any> => fetch('/api/may-chu', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'noi_dung_' + act, key: khoa(), ...p }) }).then((r) => r.json()).catch(() => ({ ok: false, error: 'net' }));
const J = JSON.stringify, XOA = 'xoa'; /* dấu của mục đã xóa trong nháp */

let SONG: Muc = {}, REV = 0, NHAP: Record<string, Nhap> = {}, dangGui = false, henGui: any = 0, canGui = false;
const K = (W.ITTS_KHO = {
  st: 'mo' as 'mo' | 'xong' | 'gui' | 'loi' | 'khoa' | 'trong', loi: '', nghe: [] as (() => void)[], mo, doi: () => { canGui = true; clearTimeout(henGui); henGui = setTimeout(gui, 700); }, goi,
  /* Danh sách nháp đang có trên máy chủ, mới nhất trước */
  nhap: () => Object.values(NHAP).sort((a, b) => b.at - a.at), ban: () => mocHien().r, ten: tenMuc, link: linkMuc, laKho: (k: string) => (KHOA_KHO as readonly string[]).includes(k), doXong: () => (canGui || dangGui ? guiHet() : Promise.resolve(K.st === 'xong')), xuatXong, boNhap, giu: giuBan, dung: [] as any[]
});
const bao = (st: typeof K.st, loi = '') => { K.st = st; K.loi = loi; K.nghe.forEach((f) => { try { f(); } catch { /* bỏ qua */ } }); };
const mocHien = (): Moc => { const m = doc(MK, {}); return { s: m.s || {}, v: m.v || {}, r: +m.r || 0 }; }, ghiMoc = (m: Moc) => LS.setItem(MK, J(m));
const mayCo = (): Muc => { const d = doc(DK, {}), k: any = {}; KHOA_KHO.forEach((x) => { if (d[x] !== undefined) k[x] = d[x]; }); return { ...SONG, ...thay(k) }; };
/* Khóa nội dung có trong bản nháp thì thay hẳn nhóm mục của khóa đó (kể cả mục đã xóa) */
function thay(k: any): Muc {
  const M = tach(k, SONG), bo = (dau: string) => Object.keys(SONG).forEach((u) => { if (u.startsWith(dau) && !(u in M)) M[u] = undefined; });
  if (k.COURSES || k.COURSE_INFO || k.SYLLABUS) bo('khoa:'); if (k.PRACTICE) bo('de:'); if (k.MOCKS) bo('thi:'); if (k.VSTEP_SESSIONS) bo(`bai:${CHINH}:`);
  if (k.COURSE_SESSIONS) khoaCoBai(SONG).forEach((c) => { if (c !== CHINH) { bo(`bai:${c}:`); if (!(c in k.COURSE_SESSIONS)) M['tt:bai:' + c] = []; } });
  return M;
}
const gon = (M: Muc): Muc => { const r: Muc = {}; Object.keys(M).forEach((u) => { if (M[u] !== undefined) r[u] = M[u]; }); return r; };

/* Ghi các mục vào bản nháp trên máy theo dạng trang quản trị đang dùng: chỉ giữ khóa nội dung khác bản đang dùng, bài không sửa cất bằng dấu { _g } */
function ghiMay(M: Muc) {
  const d = doc(DK, {}), A = ghep(M), B = ghep(SONG), mv = d._mv || {}, bai = (cid: string) => { const L = baiCua(M, cid), S = baiCua(SONG, cid), r = L.map((s) => (J(SONG[`bai:${cid}:${s.id}`]) === J(s) ? { _g: s.id } : s)); return r.length === S.length && r.every((s, i) => s._g && s._g === S[i].id) ? '=' : r; };
  KHOA_KHO.forEach((k) => {
    if (J(A[k]) === J(B[k])) { delete d[k]; delete mv[k]; return; }
    if (k === 'VSTEP_SESSIONS') d[k] = bai(CHINH); else if (k === 'COURSE_SESSIONS') { d[k] = {}; Object.keys(A[k]).forEach((c) => { d[k][c] = bai(c); }); } else d[k] = A[k];
    mv[k] = k === 'COURSES' ? B.COURSES.map((c) => c.id) : 1;
  });
  d._mv = mv; LS.setItem(DK, J(d));
}

const nap = (src: string, chinh = false) => new Promise<void>((ok, no) => { const s = document.createElement('script'); s.src = src; s.async = !chinh; if (chinh) s.dataset.chinh = '1'; s.onload = () => ok(); s.onerror = () => no(new Error(src)); document.body.appendChild(s); });
async function taiNhap(): Promise<Nhap[] | null> { const L: Nhap[] = []; for (let sau = ''; ;) { const r = await goi('nhap', { sau }); if (!r.ok) { bao(r.error === 'key' ? 'khoa' : 'loi', r.error); return null; } L.push(...r.list); if (!r.con) return L; sau = L[L.length - 1].u; } }
/* Phiên quản trị của tab này, đọc như src/js/auth.js (chạy trước mã app nên chưa có App.auth) */
const daVao = () => { let w = sessionStorage.getItem('itts-login'); if (w == null) { w = LS.getItem('itts-login-last'); if (w === 'demo') w = null; } return w == null ? navigator.webdriver && !/\.edu\.vn$/.test(location.hostname) : w === 'admin'; };
async function mo(ma: string[]) {
  W.ITTS_CHO = true; /* guard.js: đang tải, chưa phải trang hỏng */
  const cho = document.querySelector('#admin p');
  try {
    await nap('/content-data.js?t=' + Date.now());
    const B = W.ITTS_BAI, G = (B && B.goi) || {}, vao = daVao(), nhap = !vao ? null : khoa() ? taiNhap() : Promise.resolve((bao('khoa'), null));
    /* Chưa đăng nhập: hiện ô đăng nhập ngay, người gõ vào ô mới tải ngầm bài vào bộ nhớ trình duyệt (khách lạ mở trang thì không tải). Đăng nhập xong auth.js tải lại trang, lúc đó mới mở đủ bài; ở màn này không ghi gì vào nháp */
    if (!vao) {
      K.doi = () => {}; /* không đặt ITTS_BAI_DU: mã app dùng khung bài như bên học viên */ for (const f of ma) await nap(f, true); W.ITTS_CHO = false;
      document.getElementById('admin')!.addEventListener('input', () => Object.keys(G).forEach((t) => { const l = document.createElement('link'); l.rel = 'prefetch'; l.as = 'script'; l.href = `/bai/goc-${t}-${G[t]}.js`; document.head.appendChild(l); }), { once: true }); return;
    }
    W.ITTS_BAI_DU = {}; await Promise.all(Object.keys(G).map((t) => nap(`/bai/goc-${t}-${G[t]}.js`).catch(() => nap(`/bai/goc-${t}-${G[t]}.js?l=1`))));
    const D = W.ITTS_BAI_DU, C: any = {}; Object.keys(D).forEach((c) => { if (c !== 'de' && c !== CHINH) C[c] = D[c]; });
    if (B) SONG = tach({ COURSES: B.COURSES, COURSE_INFO: B.COURSE_INFO, SYLLABUS: B.SYLLABUS, VSTEP_SESSIONS: D[CHINH] || [], COURSE_SESSIONS: C, PRACTICE: (D.de || {}).PRACTICE || [], MOCKS: (D.de || {}).MOCKS || [] });
    const L = await nhap, rev = B ? B.rev : 0; REV = rev;
    if (B) hoaVao(L, rev); if (!B) bao('trong'); else if (L) bao('xong');
    for (const f of ma) await nap(f, true);
    W.ITTS_CHO = false; if (canGui) K.doi();
  } catch (e) { W.ITTS_CHO = false; if (cho) cho.innerHTML = 'Chưa tải được bài học từ máy chủ. Kiểm tra mạng rồi <a href="">tải lại trang</a>.'; console.error(e); }
}
function hoaVao(L: Nhap[] | null, rev: number) {
  const moc = mocHien(), may = gon(mayCo()), MC: Muc = { ...SONG }, s: Record<string, string> = {}, v: Record<string, number> = {};
  if (!L) { if (!Object.keys(moc.s).length) { Object.keys(SONG).forEach((u) => { s[u] = bam(SONG[u]); }); ghiMoc({ s, v, r: rev }); } return; } /* chưa nối được máy chủ: nháp trên máy giữ nguyên, mốc cũ giữ nguyên */
  NHAP = {}; L.forEach((x) => { if (x.xoa) { delete MC[x.u]; s[x.u] = XOA; } else MC[x.u] = x.data; v[x.u] = x.v; delete x.data; NHAP[x.u] = x; });
  Object.keys(MC).forEach((u) => { s[u] = bam(MC[u]); });
  const lan1 = !Object.keys(moc.s).length, H = lan1 ? hoa(MC, may, Object.fromEntries(Object.keys(SONG).map((u) => [u, bam(SONG[u])]))) : hoa(MC, may, moc.s);
  /* Máy này sửa dở mục mà người khác cũng vừa lưu: giữ số bản cũ để lúc gửi máy chủ báo trùng */
  H.suaMay.forEach((u) => { if (v[u] !== moc.v[u]) { if (moc.v[u]) v[u] = moc.v[u]; else delete v[u]; } });
  ghiMay(H.ra); ghiMoc({ s, v, r: H.suaMay.length && moc.r ? Math.min(moc.r, rev) : rev }); if (H.suaMay.length) canGui = true;
}

/* Mục đang khác mốc */
function khac(): { u: string; data?: any; bo?: number; xoa?: number }[] {
  const M = gon(mayCo()), m = mocHien(), r: any[] = [], tuNhien: [string, string][] = [];
  Object.keys(M).forEach((u) => {
    const h = bam(M[u]); if (h === m.s[u]) return;
    /* Thêm ở cuối hay xóa bớt mà không đổi chỗ mục nào: thứ tự tự đúng, không thành một nháp riêng */
    if (u.startsWith('tt:') && !NHAP[u] && J(xep(SONG[u], M[u])) === J(M[u])) { tuNhien.push([u, h]); return; }
    r.push(u in SONG && bam(SONG[u]) === h ? { u, bo: 1 } : { u, data: M[u] });
  });
  if (tuNhien.length) { tuNhien.forEach(([u, h]) => { m.s[u] = h; }); ghiMoc(m); }
  Object.keys(m.s).forEach((u) => { if (!(u in M) && m.s[u] !== XOA && !u.startsWith('tt:')) r.push(u in SONG ? { u, data: null } : { u, bo: 1 }); });
  return r;
}
async function gui(): Promise<boolean> {
  if (dangGui) return false; if (!khoa()) { bao('khoa'); return false; } if (!Object.keys(SONG).length && K.st === 'trong') return false;
  canGui = false; let L: ReturnType<typeof khac>; try { L = khac(); } catch (e: any) { bao('loi', e.message); return false; }
  L = L.filter((x) => !K.dung.some((y) => y.u === x.u)); if (!L.length) { bao(K.dung.length ? 'loi' : 'xong', K.dung.length ? 'trung' : ''); return true; }
  dangGui = true; bao('gui'); let ok = true;
  while (L.length && ok) { /* gửi từng đợt dưới 3 MB */
    const lo: typeof L = []; let n = 0; while (L.length && lo.length < 300 && (!lo.length || n + J(L[0]).length < 3e6)) { const x = L.shift()!; n += J(x).length; lo.push(x); }
    ok = await guiLo(lo, false);
  }
  dangGui = false; if (ok && !K.dung.length) { const m = mocHien(); m.r = REV; ghiMoc(m); }
  if (ok) bao(K.dung.length ? 'loi' : 'xong', K.dung.length ? 'trung' : ''); if (canGui) K.doi(); return ok;
}
async function guiLo(lo: { u: string; data?: any; bo?: number }[], de: boolean): Promise<boolean> {
  const m0 = mocHien(), r = await goi('nhap_luu', { rev: String(m0.r), by: ten(), muc: J(lo.map((x) => ({ u: x.u, v: m0.v[x.u] || 0, ...(x.bo ? { bo: 1 } : { data: x.data }), ...(de ? { de: 1 } : {}) }))) });
  if (!r.ok) { bao(r.error === 'key' ? 'khoa' : 'loi', r.error); if (r.error === 'net' || r.error === 'busy') { canGui = true; clearTimeout(henGui); henGui = setTimeout(gui, 15000); } return false; }
  const m = mocHien(); r.kq.forEach((q: any) => {
    const x = lo.find((y) => y.u === q.u)!; if (q.dung) { K.dung = K.dung.filter((y) => y.u !== q.u).concat(q); return; }
    if (x.bo) { if (q.u in SONG) m.s[q.u] = bam(SONG[q.u]); else delete m.s[q.u]; delete m.v[q.u]; delete NHAP[q.u]; }
    else { m.s[q.u] = x.data === null ? XOA : bam(x.data); m.v[q.u] = q.v; NHAP[q.u] = { u: q.u, v: q.v, by: ten(), at: Date.now(), xoa: x.data === null }; }
  });
  ghiMoc(m); return true;
}
async function guiHet(): Promise<boolean> { clearTimeout(henGui); for (let i = 0; dangGui && i < 100; i++) await new Promise((ok) => setTimeout(ok, 200)); return (await gui()) && K.st === 'xong'; }
/* Hai người cùng sửa một mục. toi = true: giữ bản trên máy này, đè bản kia; false: lấy bản kia (tải lại trang) */
async function giuBan(u: string, toi: boolean) {
  K.dung = K.dung.filter((x) => x.u !== u); const m = mocHien(), M = gon(mayCo());
  if (toi) { const ok = await guiLo([u in M ? { u, data: M[u] } : { u, data: null }], true); bao(K.dung.length ? 'loi' : ok ? 'xong' : 'loi', K.dung.length ? 'trung' : ''); return; }
  m.s[u] = u in M ? bam(M[u]) : XOA; ghiMoc(m); if (!K.dung.length) location.reload();
}
/* Bỏ nháp các mục us trên máy chủ rồi mở lại trang */
async function boNhap(us: string[]): Promise<boolean> {
  const m = mocHien(), M = gon(mayCo()), r = await goi('nhap_luu', { rev: String(m.r), by: ten(), muc: J(us.map((u) => ({ u, bo: 1, de: 1 }))) }); if (!r.ok) { bao('loi', r.error); return false; }
  us.forEach((u) => { m.s[u] = u in M ? bam(M[u]) : XOA; delete m.v[u]; delete NHAP[u]; }); ghiMoc(m); return true;
}
/* Vừa xuất bản xong bản id gồm các mục us */
function xuatXong(id: number, us: string[]) {
  const m = mocHien(), M = gon(mayCo()); us.forEach((u) => { if (u in M) { SONG[u] = M[u]; m.s[u] = bam(M[u]); } else { delete SONG[u]; delete m.s[u]; } delete m.v[u]; delete NHAP[u]; }); m.r = REV = id; ghiMoc(m); ghiMay(M);
}

/* ---------- Tên mục cho người đọc ---------- */
function tenMuc(u: string): string {
  const [l, a, b] = u.split(':'), A = W.App || {}, M = K.st === 'mo' ? SONG : { ...SONG, ...gon(mayCo()) }, tk = (id: string) => { const c = (M['khoa:' + id] || {}).c; let t = ''; try { t = c && A.courseName ? A.courseName(c) : ''; } catch { /* khóa mới thiếu ô */ } return t || (c && c.title) || id; }, v = M[u] || {};
  if (l === 'bai') return `${tk(a)} · Bài ${v.no ?? ''}${v.title ? ': ' + v.title : v.no == null ? b : ''}`; if (l === 'khoa') return `Khóa ${tk(a)}: thông tin, lộ trình`;
  if (l === 'de') return `Đề luyện: ${v.title || a}`; if (l === 'thi') return `Đề thi thử: ${v.title || v.name || a}`;
  return a === 'khoa' ? 'Thứ tự các khóa' : a === 'bai' ? `Thứ tự bài khóa ${tk(b)}` : a === 'de' ? 'Thứ tự đề luyện' : 'Thứ tự đề thi thử';
}
function linkMuc(u: string): string {
  const [l, a, b] = u.split(':'), A = W.App; if (l === 'khoa' && a) return '#/soan/khoa-hoc/' + a; if (!A || !A.adm) return '';
  const w = A.adm.W; if (l === 'bai') { const L = a === CHINH ? w.VSTEP_SESSIONS : (w.COURSE_SESSIONS || {})[a] || [], s = L.find((x: any) => x.id === b); if (!s) return ''; const i = a === CHINH ? L.indexOf(s) : ((w.SYLLABUS || {})[a] || []).findIndex((r: any) => String(r[0]) === String(s.no)); return i < 0 ? '#/soan/khoa-hoc/' + a : `#/soan/khoa-hoc/${a}/${i}`; }
  if (l === 'de') { const i = w.PRACTICE.findIndex((t: any) => t.id === a); return i < 0 ? '' : `#/soan/luyen-tap/${w.PRACTICE[i].skill}/${i}`; } if (l === 'thi') { const i = w.MOCKS.findIndex((t: any) => t.id === a); return i < 0 ? '' : `#/soan/thi-thu/${i}`; }
  return '';
}
addEventListener('online', () => { if (canGui) gui(); });
