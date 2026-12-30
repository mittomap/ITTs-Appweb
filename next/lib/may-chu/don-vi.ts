/* Chia nội dung khóa học, kho đề thành từng mục và ghép lại. Dùng chung: máy chủ (kho.ts), trang quản trị (khach/kho.ts), lệnh scripts/bai.mjs.
   Mục: 'khoa:<khóa>' { c: dòng khóa, i: trang giới thiệu, s: lộ trình }, 'bai:<khóa>:<bài>', 'de:<đề luyện>', 'thi:<đề thi thử>',
        'tt:khoa', 'tt:bai:<khóa>', 'tt:de', 'tt:thi' = thứ tự (danh sách mã). */
export type Kho = { COURSES: any[]; COURSE_INFO: Record<string, any>; SYLLABUS: Record<string, any[]>; VSTEP_SESSIONS: any[]; COURSE_SESSIONS: Record<string, any[]>; PRACTICE: any[]; MOCKS: any[] };
export type Muc = Record<string, any>;
export const KHOA_KHO = ['COURSES', 'COURSE_INFO', 'SYLLABUS', 'VSTEP_SESSIONS', 'COURSE_SESSIONS', 'PRACTICE', 'MOCKS'] as const;
export const CHINH = 'vstep-b1ft'; /* khóa có nội dung nằm ở VSTEP_SESSIONS, các khóa khác ở COURSE_SESSIONS */
const isO = (v: any) => !!v && typeof v === 'object' && !Array.isArray(v), isA = Array.isArray;

/* Dấu nội dung: ngắn, giống nhau ở trình duyệt và máy chủ; chỉ để biết có đổi không */
export function bamChu(s: string) {
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36) + '.' + s.length.toString(36);
}
export const bam = (v: any) => bamChu(JSON.stringify(v));

/* goc: mục đang có, để mở dấu gọn của bản nháp ({ _g: mã bài } = bài không sửa, '=' = cả khóa không sửa; content.js, A.draftPack) */
/* Đề demo VSTEP, APTIS đã thay bằng đề OLMS (28/12/2026). File bỏ đề thì database không tự bỏ, nên lúc nạp từ file phải dọn đúng các mã này (napNguon ở kho.ts). Cùng danh sách với A.deCu trong src/js/content.js. TOEIC không có ở đây */
export const DE_BO = /^(de|thi):(mock-[1-5]|mock-aptis-(a2|b1|b2|b1-2)|(reading|listening)-[1-8]|writing-[1-8]|speaking-[1-5]|(reading|listening)-olms-b[12]-[1-8]|(vp-a2|ap-(a2|b1|b2))-(core|reading|listening|writing|speaking)-\d|mix-(vstep|aptis)-(a2|b1|b2)-\d)$|^bai:(vstep-a2:va2-\d+|vstep-b1:v\d+|vstep-b2:vb2-\d+|aptis-b1(ct|ft):abf-\d+|aptis-(a2:aa2|b1:ab1|b2:ab2)-\d+)$/; /* bai: 29/12/2026 bài VSTEP lấy từ OLMS chuyển sang vstep-a2ft, b1ft, b2ft (chỗ cũ nay là 36 bài mã -tc-), 16 bài nháp abf- thay bằng ab1-ct-; bài APTIS tốc độ Nhanh từ lần nạp cũ còn nằm ở khóa Bình thường */
export function tach(K: Partial<Kho>, goc?: Muc): Muc {
  const M: Muc = {}, them = (u: string, v: any) => { if (u in M) throw new Error('Trùng mã: ' + u); M[u] = v; };
  const ma = (x: any, o: string) => { if (!isO(x) || typeof x.id !== 'string' || !x.id || /[:/]/.test(x.id)) throw new Error('Mục không có mã đúng: ' + o); return x.id as string; };
  if (K.COURSES || K.COURSE_INFO || K.SYLLABUS) {
    const cu = (goc ? gomKhoa(goc) : null) as Kho | null, C = K.COURSES || cu?.COURSES || [], I = K.COURSE_INFO || cu?.COURSE_INFO || {}, S = K.SYLLABUS || cu?.SYLLABUS || {}, ids = C.map((c) => ma(c, 'khóa'));
    [...new Set(ids.concat(Object.keys(I), Object.keys(S)))].forEach((id) => { const o: any = {}, c = C.find((x) => x.id === id); if (c) o.c = c; if (I[id] !== undefined) o.i = I[id]; if (S[id] !== undefined) o.s = S[id]; them('khoa:' + id, o); });
    M['tt:khoa'] = ids;
  }
  const bai = (cid: string, L: any) => {
    if (L === '=') { if (goc) Object.keys(goc).forEach((u) => { if (u.startsWith(`bai:${cid}:`)) M[u] = goc[u]; }); if (goc && goc['tt:bai:' + cid]) M['tt:bai:' + cid] = goc['tt:bai:' + cid]; return; }
    if (!isA(L)) return; const tt: string[] = [];
    L.forEach((s) => { if (isO(s) && s._g) { const u = `bai:${cid}:${s._g}`; if (goc && u in goc) { M[u] = goc[u]; tt.push(s._g); } return; } const id = ma(s, 'bài học khóa ' + cid); them(`bai:${cid}:${id}`, s); tt.push(id); });
    M['tt:bai:' + cid] = tt;
  };
  if (K.VSTEP_SESSIONS) bai(CHINH, K.VSTEP_SESSIONS);
  if (K.COURSE_SESSIONS) Object.keys(K.COURSE_SESSIONS).forEach((cid) => { if (cid !== CHINH) bai(cid, K.COURSE_SESSIONS![cid]); });
  ([['PRACTICE', 'de'], ['MOCKS', 'thi']] as const).forEach(([k, l]) => { const L = K[k]; if (!L) return; M['tt:' + l] = L.map((t) => { const id = ma(t, l === 'de' ? 'đề luyện' : 'đề thi thử'); them(`${l}:${id}`, t); return id; }); });
  return M;
}
/* Xếp theo danh sách thứ tự; mục không có trong danh sách thì nằm cuối */
export function xep(tt: any, co: string[]): string[] { const S = new Set(co), r = (isA(tt) ? tt : []).filter((x: string) => S.has(x)), R = new Set(r); return [...new Set(r)].concat(co.filter((x) => !R.has(x))) as string[]; }
const maCua = (M: Muc, dau: string) => Object.keys(M).filter((u) => u.startsWith(dau)).map((u) => u.slice(dau.length));
function gomKhoa(M: Muc) {
  const K: any = { COURSES: [], COURSE_INFO: {}, SYLLABUS: {} };
  xep(M['tt:khoa'], maCua(M, 'khoa:')).forEach((id) => { const o = M['khoa:' + id]; if (o.c) K.COURSES.push(o.c); if (o.i !== undefined) K.COURSE_INFO[id] = o.i; if (o.s !== undefined) K.SYLLABUS[id] = o.s; });
  return K;
}
export const baiCua = (M: Muc, cid: string): any[] => xep(M['tt:bai:' + cid], maCua(M, `bai:${cid}:`)).map((id) => M[`bai:${cid}:${id}`]);
export const khoaCoBai = (M: Muc): string[] => [...new Set(maCua(M, 'tt:bai:').concat(maCua(M, 'bai:').map((x) => x.split(':')[0])))];
export function ghep(M: Muc): Kho {
  const K = gomKhoa(M) as Kho; K.VSTEP_SESSIONS = baiCua(M, CHINH); K.COURSE_SESSIONS = {};
  const thuTu = xep(K.COURSES.map((c) => c.id), khoaCoBai(M)); thuTu.forEach((cid) => { if (cid !== CHINH) K.COURSE_SESSIONS[cid] = baiCua(M, cid); });
  K.PRACTICE = xep(M['tt:de'], maCua(M, 'de:')).map((id) => M['de:' + id]); K.MOCKS = xep(M['tt:thi'], maCua(M, 'thi:')).map((id) => M['thi:' + id]);
  return K;
}

/* Đề thuộc kỳ thi nào: ô exam, không có thì theo mã khóa (vstep-b1, aptis-b2...). Không rõ thì trả chuỗi rỗng, máy chủ không cho xuất bản */
export function kyThiCua(t: any): string { const e = String(t?.exam || (/^(vstep|aptis|toeic)-/.exec(String(t?.course || '')) || ['', ''])[1]).toUpperCase(); return /^(VSTEP|APTIS|TOEIC)$/.test(e) && (!t.exam || t.exam === e) ? e : ''; }

/* Kiểm hình dạng trước khi nhận, cùng điều kiện với app (content.js, SHAPE): sai thì app bỏ cả khóa đó, học viên mất bài */
const moi = (a: any, f: (x: any) => boolean) => isA(a) && a.every(f), trang = (p: any) => isO(p) && moi(p.pages, (g) => isO(g) && typeof g.kind === 'string');
const MA = /^(?!goc-)[\w-]{1,80}$/; /* mã khóa, bài, đề: nằm trong địa chỉ /bai/<mã>-<bản>.js nên chỉ chữ không dấu, số, gạch */
export function hinhDung(u: string, v: any): boolean {
  const [l, a, b, du] = u.split(':'); if (du !== undefined || (a !== undefined && !MA.test(a)) || (b !== undefined && !MA.test(b))) return false;
  if (l === 'tt') return moi(v, (x) => typeof x === 'string') && (a === 'bai' ? !!b : /^(khoa|de|thi)$/.test(a) && b === undefined);
  if (!isO(v) || !a) return false;
  if (l === 'khoa') return b === undefined && (v.c === undefined || (isO(v.c) && v.c.id === a)) && (v.i === undefined || isO(v.i)) && (v.s === undefined || moi(v.s, isA)) && (v.c || v.i || v.s) !== undefined;
  if (l === 'bai') return !!b && v.id === b && moi(v.parts, trang);
  if (b !== undefined || v.id !== a) return false;
  if (l === 'thi') return v.secs ? moi(v.secs, (s) => isO(s) && typeof s.k === 'string' && moi(s.parts, (p) => isO(p) && typeof p.type === 'string' && (p.type !== 'qt' || moi(p.qs, isO)))) : isO(v.L) && isA(v.L.p1) && isA(v.L.p2) && isA(v.L.p3) && moi(v.R, (r) => isO(r) && isA(r.qs) && isA(r.text)) && moi(v.W, isO) && moi(v.S, isO);
  if (l === 'de') return typeof v.skill === 'string' && (v.skill !== 'mixed' || moi(v.blocks, (x) => isO(x) && typeof x.skill === 'string' && (x.qs ? isA(x.qs) : x.skill === 'writing' ? isA(x.checks) : isA(x.stages))));
  return false;
}

/* Tách câu hỏi khỏi đề: mỗi mảng câu thành các dòng (duong = đường dẫn tới mảng), chỗ cũ để mảng trống; ghepDe đặt lại y nguyên */
const O_CAU = new Set(['qs', 'stages', 'items', 'sets', 'p1', 'p2', 'p3', 'W', 'S']);
export function tachDe(t: any): { data: any; cau: { duong: string; pos: number; data: any }[] } {
  const cau: { duong: string; pos: number; data: any }[] = [];
  const di = (o: any, d: string): any => { if (isA(o)) return o.map((x, i) => di(x, d + i + '/')); if (!isO(o)) return o; const r: any = {}; for (const k of Object.keys(o)) { if (O_CAU.has(k) && isA(o[k])) { o[k].forEach((x: any, i: number) => cau.push({ duong: d + k, pos: i, data: x })); r[k] = []; } else r[k] = di(o[k], d + k + '/'); } return r; };
  return { data: di(t, ''), cau };
}
export function ghepDe(data: any, cau: { duong: string; data: any }[]) { /* cau: đã xếp theo pos */
  const t = JSON.parse(JSON.stringify(data)); cau.forEach((c) => { let o = t; c.duong.split('/').forEach((k) => { o = o[k]; }); o.push(c.data); }); return t;
}
export function tachBai(s: any) { const { parts } = s; return { data: { ...s, parts: 0 }, phan: (parts as any[]).map((p) => ({ data: { ...p, pages: 0 }, trang: p.pages as any[] })) }; }
export const ghepBai = (data: any, phan: { data: any; trang: any[] }[]) => ({ ...data, parts: phan.map((p) => ({ ...p.data, pages: p.trang })) });

/* Chữ trong câu, để tìm trong kho */
export function chuTrong(v: any): string { const L: string[] = [], di = (x: any, k: string) => { if (typeof x === 'string') { if (!/^(audio|img|src|kind|id)$/.test(k) && !/^(https?:|data:|assets\/)/.test(x)) L.push(x); } else if (isA(x)) x.forEach((y) => di(y, k)); else if (isO(x)) Object.keys(x).forEach((y) => di(x[y], y)); }; di(v, ''); return L.join(' ').replace(/[*_\s\0]+/g, ' ').slice(0, 6000); }

/* Hòa phần sửa trên máy với bản trên máy chủ. moc: dấu của từng mục lúc máy này khớp máy chủ lần cuối. Mục có dấu khác mốc = máy này vừa sửa thì giữ, còn lại lấy bản máy chủ */
export function hoa(mayChu: Muc, may: Muc, moc: Record<string, string>): { ra: Muc; suaMay: string[] } {
  const ra: Muc = {}, suaMay: string[] = [];
  new Set([...Object.keys(mayChu), ...Object.keys(may)]).forEach((u) => {
    const co = u in may, sua = co ? bam(may[u]) !== moc[u] : u in moc && moc[u] !== 'xoa'; /* từng có mà nay không còn = máy này vừa xóa */
    if (sua && (co || u in mayChu)) { suaMay.push(u); if (co) ra[u] = may[u]; } else if (u in mayChu) ra[u] = mayChu[u];
  });
  return { ra, suaMay };
}
