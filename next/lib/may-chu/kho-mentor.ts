/* Chỗ cất phần cài đặt và tình hình trực của Hỏi Mentor: bảng mentors, mentor_rooms.
   mentor_rooms: mỗi phòng một dòng, thêm một dòng code '*' giữ cài đặt và tình hình chung của mọi phòng (giờ trực, bản đệm Zoom, đếm sai mật khẩu).
   mentor.ts giữ nguyên văn luật của mentor.gs, vẫn gọi theo tên như Script Properties (MENTOR_CFG, MENTOR_TEAM, MENTOR_DEMO, ROOM_<phòng>, ZOOM_<khóa>, MT_STAT_<Mentor>, mentor_state).
   File này đổi qua lại giữa tên đó và cột trong bảng, nên thêm một tên mới thì thêm cả hai chiều ở đây. */
import type { Db } from '../db';
import { giaiMa, maHoa } from './chung';

type Ca = { day?: string; live: Record<string, unknown>; late: unknown[]; off: Record<string, number> };
/* Xếp phòng theo mã để so chữ biết có đổi hay không */
export const chuCa = (s: Partial<Ca>) => JSON.stringify({ day: s.day, live: Object.fromEntries(Object.entries(s.live || {}).sort(([a], [b]) => (a < b ? -1 : 1))), late: s.late || [], off: s.off || {} }, (_k, v) => (typeof v === 'string' ? v.replace(/\0/g, '') : v));
const doi = (s: string | undefined) => { try { return JSON.parse(s || 'null'); } catch { return null; } };

export async function docKho(c: Db) {
  const r = (await c.query(`select (select json_agg(m order by m.sort_order, m.code) from mentors m) m, (select json_agg(r) from mentor_rooms r where code <> '*') r, (select row_to_json(x) from (select schedule, demo_login, shift_date, late_requests, closed_devices, zoom_cache, zoom_keys from mentor_rooms where code = '*') x) d`)).rows[0];
  const K = new Map<string, string>(), D = new Map<string, string>(), d = r.d, M = r.m || [], R = r.r || [];
  const doiNgu = M.filter((m: any) => m.in_team).map((m: any) => ({ id: m.code, name: m.name, on: m.is_active, xung: m.pronoun, voice: m.voice, open: m.is_trial, rooms: m.room_codes, shifts: m.shifts, h: m.login_code_hash, k: m.locked_at ? new Date(m.locked_at).getTime() : 0 }));
  if (M.length) K.set('MENTOR_TEAM', JSON.stringify(doiNgu));
  for (const m of M) K.set('MT_STAT_' + m.code, JSON.stringify({ n: m.session_count, m: m.total_minutes, d: m.daily_sessions, rs: m.rating_total, rn: m.rating_count }));
  const live: Ca['live'] = {};
  for (const x of R) {
    if (x.current_shift !== null) live[x.code] = x.current_shift;
    if (x.zoom_meeting_number !== null) K.set('ROOM_' + x.code, [x.zoom_meeting_number, x.zoom_passcode || '', x.zoom_url || '', x.zoom_name || ''].join('|').replace(/\|+$/, ''));
  }
  if (d?.schedule) K.set('MENTOR_CFG', JSON.stringify(d.schedule));
  if (d?.demo_login) K.set('MENTOR_DEMO', JSON.stringify(d.demo_login));
  /* Khóa Zoom: { ZOOM_SDK_KEY, ..., ZOOM_OLD }. Không giải mã được (đổi DATA_KEY mà quên giữ khóa cũ) thì dùng biến môi trường, không làm hỏng cả hàng chờ */
  if (d?.zoom_keys) try { for (const [k, v] of Object.entries(JSON.parse(giaiMa(d.zoom_keys, 'zoom_keys')))) K.set(k, String(v)); } catch { console.error('zoom_keys: không giải mã được, kiểm DATA_KEY'); }
  if (d?.shift_date || Object.keys(live).length) K.set('mentor_state', chuCa({ day: d?.shift_date || undefined, live, late: d?.late_requests, off: d?.closed_devices }));
  for (const [k, x] of Object.entries<any>(d?.zoom_cache || {})) if (x.e > Date.now()) D.set(k, x.v);
  return { K, D };
}

/* Ghi những tên đã đổi */
export async function ghiKho(c: Db, ten: Iterable<string>, K: Map<string, string>) {
  /* Danh sách Mentor trước, thống kê sau: người mới phải có dòng rồi mới cộng lượt */
  const L = [...ten], zoom = L.filter((k) => k.startsWith('ZOOM_'));
  if (zoom.length) await c.query("insert into mentor_rooms (code, zoom_keys) values ('*', $1) on conflict (code) do update set zoom_keys = excluded.zoom_keys", [maHoa(JSON.stringify(Object.fromEntries([...K].filter(([k, v]) => k.startsWith('ZOOM_') && v))), 'zoom_keys')]);
  for (const k of L.filter((x) => !x.startsWith('ZOOM_')).sort((a, b) => Number(a.startsWith('MT_STAT_')) - Number(b.startsWith('MT_STAT_')))) {
    const v = K.get(k) || '', o = doi(v);
    if (k === 'MENTOR_TEAM') {
      const T: any[] = Array.isArray(o) ? o.filter((m) => m && m.id) : [];
      await c.query("update mentors set in_team = false, login_code_hash = '' where in_team and not code = any($1)", [T.map((m) => String(m.id))]);
      for (const [i, m] of T.entries()) await c.query(`insert into mentors (code, name, is_active, is_trial, pronoun, voice, room_codes, shifts, login_code_hash, locked_at, sort_order) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
        on conflict (code) do update set name = excluded.name, in_team = true, is_active = excluded.is_active, is_trial = excluded.is_trial, pronoun = excluded.pronoun, voice = excluded.voice, room_codes = excluded.room_codes, shifts = excluded.shifts, login_code_hash = excluded.login_code_hash, locked_at = excluded.locked_at, sort_order = excluded.sort_order`,
        [String(m.id), String(m.name || ''), m.on !== false, m.open === true, m.xung || '', m.voice || '', (m.rooms || []).map(String), JSON.stringify(m.shifts || []), m.h || '', +m.k ? new Date(+m.k) : null, i + 1]);
    } else if (k.startsWith('MT_STAT_')) {
      const s = o || {}; await c.query(`insert into mentors (code, in_team, session_count, total_minutes, daily_sessions, rating_total, rating_count) values ($1, false, $2, $3, $4, $5, $6)
        on conflict (code) do update set session_count = excluded.session_count, total_minutes = excluded.total_minutes, daily_sessions = excluded.daily_sessions, rating_total = excluded.rating_total, rating_count = excluded.rating_count`,
        [k.slice(8), Math.round(+s.n || 0), Math.round(+s.m || 0), JSON.stringify(s.d || {}), Math.round(+s.rs || 0), Math.round(+s.rn || 0)]);
    } else if (k.startsWith('ROOM_')) {
      const [so = '', ma = '', link = '', tenPhong = ''] = v.split('|');
      await c.query('insert into mentor_rooms (code, zoom_meeting_number, zoom_passcode, zoom_url, zoom_name) values ($1,$2,$3,$4,$5) on conflict (code) do update set zoom_meeting_number = excluded.zoom_meeting_number, zoom_passcode = excluded.zoom_passcode, zoom_url = excluded.zoom_url, zoom_name = excluded.zoom_name', [k.slice(5), so, ma, link, tenPhong]);
    } else if (k === 'MENTOR_CFG' || k === 'MENTOR_DEMO') {
      const cot = k === 'MENTOR_CFG' ? 'schedule' : 'demo_login';
      await c.query(`insert into mentor_rooms (code, ${cot}) values ('*', $1) on conflict (code) do update set ${cot} = excluded.${cot}`, [o === null ? null : JSON.stringify(o)]);
    } else if (k === 'mentor_state') {
      const s: Ca = o || { live: {}, late: [], off: {} }, LV = JSON.stringify(s.live || {});
      await c.query("insert into mentor_rooms (code, shift_date, late_requests, closed_devices) values ('*',$1,$2,$3) on conflict (code) do update set shift_date = excluded.shift_date, late_requests = excluded.late_requests, closed_devices = excluded.closed_devices", [s.day || null, JSON.stringify(s.late || []), JSON.stringify(s.off || {})]);
      await c.query('insert into mentor_rooms (code, current_shift) select key, value from json_each($1::json) on conflict (code) do update set current_shift = excluded.current_shift where mentor_rooms.current_shift::text is distinct from excluded.current_shift::text', [LV]);
      await c.query('update mentor_rooms set current_shift = null where current_shift is not null and not code = any($1)', [Object.keys(s.live || {})]);
    } else throw new Error('Cài đặt chưa có chỗ cất: ' + k);
  }
}
/* Bản đệm hỏi Zoom: chỉ thay những tên vừa đổi, hai yêu cầu cùng lúc không đè nhau. giay = 0: bỏ */
export const ghiDem = (c: Db, D: Map<string, string>, doiDem: Map<string, number>) => c.query("insert into mentor_rooms (code, zoom_cache) values ('*', $1) on conflict (code) do update set zoom_cache = coalesce(mentor_rooms.zoom_cache, '{}') || excluded.zoom_cache",
  [JSON.stringify(Object.fromEntries([...doiDem].map(([k, giay]) => [k, { v: giay ? D.get(k) : '', e: giay ? Date.now() + giay * 1000 : 0 }])))]);

/* Một lần trung tâm cộng bù là một dòng mentor_sessions, status credit. $1 mã, $2 học viên, $3 mã lượt được bù hoặc trống, $4 nội dung, $5 lúc cộng (mili giây), $6 id tài khoản hoặc null */
export const CONG_BU = `insert into mentor_sessions (code, session_date, learner_key, status, credited_session_id, data, created_at, account_id)
  select $1, (t at time zone 'Asia/Ho_Chi_Minh')::date, $2, 'credit', (select id from mentor_sessions where code = $3 and status <> 'credit'), $4, t, (select id from accounts where id = $6::uuid) from to_timestamp($5::float8 / 1000) t on conflict (code) do update set data = excluded.data where mentor_sessions.status = 'credit'`;
