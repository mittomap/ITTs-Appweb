/* Đăng ký thi (chuyển từ thi.gs), action mentor_thi_*. Số giấy tờ mã hóa trong cột riêng, học viên và danh sách quản trị chỉ thấy 4 số cuối;
   idno (xem số đầy đủ) ghi lại ai xem, lúc nào. Hồ sơ tự xóa sau 12 tháng kể từ lần cập nhật cuối. */
import { locSo } from './hoc-vien';
import { db, giaoDich, type Db } from '../db';
import { chu, chuNhan, giaiMa, json, laNgay, laQuanTri, loi, maHoa, ngayVN, SAI_KHOA, toiLuot, type P, type TraLoi } from './chung';

const TT = ['received', 'finding', 'agree', 'registered', 'scored', 'fix', 'cancelled'];
const O_TIN: Record<string, number> = { fullName: 60, dob: 10, gender: 10, birthPlace: 60, ethnic: 30, nationality: 40, idType: 20, idNo: 14, idIssue: 10, idPlace: 80, idExpiry: 10, phone: 15, email: 80, address: 160, org: 100, studentId: 30, purpose: 80, specialNote: 200 };
const GUI = 'Học viên gửi thông tin', SUA = 'Học viên sửa thông tin'; /* đếm lượt gửi theo hai câu này trong lịch sử hồ sơ */
type HS = Record<string, any>;

const mo = (r: any): HS => { const o = r.data as HS; o.owner = r.learner_key; try { o.info.idNo = giaiMa(r.id_number_encrypted, 'thi:' + r.code); } catch { o.maLoi = r.id_number_encrypted; console.error('Không giải mã được số giấy tờ của hồ sơ', r.code); } return o; };
const tim = async (c: Db, id: string) => { const r = (await c.query('select * from exam_registrations where code = $1 for update', [id])).rows[0]; return r ? mo(r) : null; };
const bo = (c: Db, id: string) => c.query('delete from exam_registrations where code = $1', [id]);
async function ghi(c: Db, o: HS) {
  const { owner, maLoi, ...d } = o, /* maLoi: thiếu khóa cũ, giữ nguyên bản mã hóa, không ghi đè */
    ma = maLoi && !o.info.idNo ? maLoi : maHoa(o.info.idNo || '', 'thi:' + o.id),
    data = { ...d, info: { ...o.info, idNo: '' } };
  await c.query(`insert into exam_registrations (code, learner_key, exam, status, id_number_encrypted, data, created_at, updated_at) values ($1,$2,$3,$4,$5,$6,$7,$8)
    on conflict (code) do update set exam = excluded.exam, status = excluded.status, id_number_encrypted = excluded.id_number_encrypted, data = excluded.data, updated_at = excluded.updated_at`,
    [o.id, owner, o.exam, o.status, ma, JSON.stringify(data), new Date(o.at), new Date(o.upd || o.at)]);
}
const ra = (o: HS, admin = false) => { const r = structuredClone(o), n = String(r.info.idNo || ''); if (admin && o.maLoi && !n) r.loiSo = 1; delete r.maLoi; delete r.owner; if (!admin) delete r.xem; r.info.idNo = n ? '••••' + n.slice(-4) : ''; return r; };
const soHS = (o: HS) => String(o.info.phone || '').replace(/\D/g, '');
const sua = (o: HS, note: string, now: number) => { o.hist = [...(o.hist || []), { s: o.status, at: now, note }].slice(-40); o.upd = now; };

export async function thi(p: P): Promise<TraLoi> {
  const act = p.action.replace(/^mentor_thi_/, ''), id = chu(p.id, 30).replace(/[^a-z0-9]/gi, '');
  if (act === 'ping') return { ok: true, thi: 1 };
  const admin = /^(list|idno|set|rm)$/.test(act); if (!admin && !/^(my|send|ok|cancel|del)$/.test(act)) return loi('action');
  if (admin && !laQuanTri(p.key)) return SAI_KHOA;
  const owner = admin ? '' : chuNhan(p.uid); if (!admin && !owner) return loi('uid');
  if (toiLuot('thi', 21600)) await db.query("delete from exam_registrations where updated_at < now() - interval '365 days' or (data ? 'an' and updated_at < now() - interval '6 hours')");
  if (act === 'list') { const L = (await db.query('select * from exam_registrations where not data ? \'an\' order by created_at')).rows.map((r) => ra(mo(r), true)), thay = await locSo(p, L.map(soHS)); return { ok: true, list: L.filter((o) => thay(soHS(o))) }; }
  if (act === 'my') return { ok: true, list: (await db.query('select * from exam_registrations where learner_key = $1 and not data ? \'an\' order by created_at', [owner])).rows.map((r) => ra(mo(r))) };
  return giaoDich('thi:' + (admin ? id : owner), (c) => (admin ? quanTri(c, act, id, p) : hocVien(c, act, id, owner, p)));
}

async function quanTri(c: Db, act: string, id: string, p: P): Promise<TraLoi> {
  const o = await tim(c, id), now = Date.now(); if (!o || o.an) return loi('id'); if (!(await locSo(p, [soHS(o)]))(soHS(o))) return loi('quyen');
  if (act === 'rm') { await bo(c, id); return { ok: true }; }
  if (act === 'idno') { o.xem = [...(o.xem || []), { at: now, by: chu(p.by, 60) }].slice(-20); await ghi(c, o); return { ok: true, idNo: o.info.idNo || '', xem: o.xem }; } /* không đổi upd để không chặn người đang gõ */
  if (String(p.upd || '') !== String(o.upd)) return { ok: false, error: 'new', o: ra(o, true) }; /* học viên vừa sửa, hoặc nhân viên khác vừa lưu */
  const v = json(p.o, 6000); if (!v || !TT.includes(v.status)) return loi('data');
  if (v.status === 'registered' && (!chu(v.place, 200) || !laNgay(v.date))) return loi('date');
  const was = o.status, lich = () => [o.place, o.date, o.time, o.fee].join('|'), cu = lich();
  Object.assign(o, { status: v.status, by: chu(p.by, 60), msg: chu(v.msg, 800), place: chu(v.place, 200), date: laNgay(v.date), time: chu(v.time, 60), fee: chu(v.fee, 60), sbd: chu(v.sbd, 40), score: chu(v.score, 120) });
  if (o.status === 'agree' && (was !== 'agree' || cu !== lich())) o.ok = 0; /* đổi lịch thì hỏi lại học viên */
  sua(o, was === o.status ? 'Trung tâm cập nhật' : '', now); await ghi(c, o); return { ok: true, o: ra(o, true) };
}

async function hocVien(c: Db, act: string, id: string, owner: string, p: P): Promise<TraLoi> {
  const now = Date.now(), o = id ? await tim(c, id) : null; if (o?.an) return loi('id');
  if (act !== 'send') {
    if (!o || o.owner !== owner) return loi('id');
    if (act === 'del') { if (!/^(cancelled|scored)$/.test(o.status)) return loi('st'); 
      /* Xóa hết thông tin ngay. Vừa gửi trong 6 giờ thì giữ cái vỏ trống (an) để gửi rồi xóa liên tục vẫn bị đếm, sau đó dọn nốt */
      const H = (o.hist || []).filter((h: HS) => h.at > now - 6 * 3600e3 && (h.note === GUI || h.note === SUA)); if (!H.length) { await bo(c, id); return { ok: true }; }
      await ghi(c, { id, owner, exam: o.exam, status: 'cancelled', at: o.at, upd: now, info: {}, hist: H, an: 1 }); return { ok: true }; }
    if (act === 'cancel') {
      if (/^(registered|scored)$/.test(o.status)) return loi('st'); /* đã nộp cho đơn vị thi: phải hỏi trung tâm */
      if (o.status !== 'cancelled') { o.status = 'cancelled'; sua(o, 'Học viên hủy', now); await ghi(c, o); } return { ok: true, o: ra(o) };
    }
    if (o.status !== 'agree') return { ok: false, error: 'st', o: ra(o) };
    if (o.ok) return { ok: true, o: ra(o) };
    if (String(p.upd || '') !== String(o.upd)) return { ok: false, error: 'new', o: ra(o) }; /* trung tâm vừa đổi lịch thì phải xem lại */
    o.ok = now; sua(o, 'Học viên đồng ý lịch thi', now); await ghi(c, o); return { ok: true, o: ra(o) };
  }
  const v = json(p.o, 8000); if (!v || !v.info || !id) return loi('data');
  if (o && o.owner !== owner) return loi('id');
  if (o && !/^(received|finding|agree|fix)$/.test(o.status)) return { ok: false, error: 'st', o: ra(o) };
  if (!o && p.edit === '1') return loi('id');
  const info: Record<string, string> = {}; for (const k in O_TIN) info[k] = chu(v.info[k], O_TIN[k]);
  info.phone = info.phone.replace(/\D/g, ''); info.idNo = /^•/.test(info.idNo) ? '' : info.idNo.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  if (o && !info.idNo && info.idType === o.info.idType) info.idNo = o.info.idNo; /* sửa mà để trống số giấy tờ: giữ số đã gửi */
  if (info.fullName.split(/\s+/).length < 2 || !/^0\d{9}$/.test(info.phone) || !laNgay(info.dob) || !(info.idType === 'CCCD' ? /^\d{12}$/ : /^[A-Z0-9]{6,12}$/).test(info.idNo) || !/^[A-Z]{3,10}$/.test(String(v.exam || ''))) return loi('data');
  if (!o && (await c.query("select 1 from exam_registrations where learner_key = $1 and exam = $2 and (status in ('received','finding','agree','fix') or (status = 'registered' and not (coalesce(data->>'date', '') <> '' and data->>'date' < $3))) limit 1", [owner, v.exam, ngayVN(now)])).rows[0]) return loi('open');
  const muon: HS = { exam: o ? o.exam : v.exam, test: chu(v.test, 80), level: chu(v.level, 40), month: /^\d{4}-\d{2}$/.test(String(v.month || '')) ? v.month : '', city: chu(v.city, 80), need: laNgay(v.need), note: chu(v.note, 400) };
  muon.weeks = muon.month && Array.isArray(v.weeks) ? [1, 2, 3, 4].filter((w) => v.weeks.includes(w)) : [];
  const khac = !!o && Object.keys(muon).some((k) => JSON.stringify(muon[k]) !== JSON.stringify(o[k]));
  /* Gửi lại vì mạng chập chờn: y hệt bản đã nhận thì thôi */
  if (o && p.edit !== '1' && !khac && Object.keys(info).every((k) => info[k] === (o.info[k] || ''))) return { ok: true, o: ra(o) };
  /* Đếm từ lịch sử của các hồ sơ: mỗi tài khoản 20 lượt trong 6 giờ (tài khoản mẫu 100), cả hệ thống 200 lượt mỗi giờ */
  const mau = p.demo === '1', gui = (await c.query(`select count(*) filter (where r.learner_key = $1)::int rieng, count(*) filter (where (h->>'at')::float8 > $2)::int chung from exam_registrations r, jsonb_array_elements(r.data->'hist') h
    where r.updated_at > to_timestamp($3::float8 / 1000) and h->>'note' = any($4) and (h->>'at')::float8 > $3`, [owner, now - 3600e3, now - 6 * 3600e3, [GUI, SUA]])).rows[0];
  if (gui.chung >= 200 || gui.rieng >= (mau ? 100 : 20)) return loi('many');
  const n: HS = o || { id, owner, at: now, status: 'received', hist: [], msg: '', place: '', date: '', time: '', fee: '', sbd: '', score: '' };
  Object.assign(n, muon, { info, agree: now });
  if (o && n.status === 'fix') n.status = 'received';
  if (o && n.status === 'agree' && khac) Object.assign(n, { status: 'received', ok: 0, msg: '' }); /* đổi tuần, nơi thi lúc chờ chốt: trung tâm phải tìm lại */
  if (mau) n.demo = 1;
  sua(n, o ? SUA : GUI, now); await ghi(c, n); return { ok: true, o: ra(n) };
}
