/* Đề của từng kỳ thi ↔ cột trong database (bang/017_tach_de_theo_ky_thi.sql). Mỗi kỳ thi hai bảng: <kỳ thi>_tests giữ đề và phần dùng chung
   (đoạn nghe, bài đọc, lời dặn từng part), <kỳ thi>_questions giữ mỗi câu một dòng. Kỳ thi nào có cột nào khai hết ở KY; đọc, ghi, tìm đều qua file này.
   App vẫn nhận đề đúng hình dạng cũ: ghepCot(tachCot(đề)) giống đề gốc từng ký tự. Trường lạ nằm ở cột extra với tên của app;
   đề nào không ghép lại được y nguyên thì cả đề giữ bản gốc trong extra._goc, app vẫn đọc được. */
import { chu } from './chung';
import { chuTrong, ghepDe, kyThiCua, tachDe } from './don-vi';

type O = Record<string, any>;
/* Tên trường của app, tên cột, kiểu. Thứ tự là thứ tự trường quen thuộc của app */
type Cot = [truong: string, cot: string, kieu: 'chu' | 'so' | 'json' | 'mot' | 'mot_chu' | 'ds1'];
const isO = (v: any): v is O => !!v && typeof v === 'object' && !Array.isArray(v), isA = Array.isArray, J = JSON.stringify;

/* ---------- Trường của đề ---------- */
const DE_CHUNG: Cot[] = [['skill', 'skill', 'chu'], ['src', 'source', 'chu'], ['fixed', 'keep_order', 'mot'], ['no', 'test_number', 'so'], ['level', 'level', 'chu'], ['title', 'title', 'chu'], ['theme', 'theme', 'chu'], ['mins', 'minutes', 'so'], ['desc', 'description', 'chu'], ['free', 'is_free', 'mot_chu'], ['blocks', 'practice_parts', 'json']];
/* ---------- Trường của câu ---------- */
const TN: Cot[] = [['p', 'prompt', 'chu'], ['opts', 'options', 'json'], ['a', 'answer', 'so'], ['ex', 'explanation', 'chu']];
const NGHE: Cot[] = [['audio', 'audio', 'chu'], ['script', 'script', 'chu']], DOC: Cot[] = [['para', 'paragraph_number', 'so'], ['ev', 'evidence', 'chu']];
const NOI: Cot[] = [['prep', 'preparation_seconds', 'so'], ['lim', 'speaking_seconds', 'so'], ['sample', 'sample_answer', 'chu'], ['checks', 'checklist', 'json']];
type Ky = { de: Cot[]; phan: string[]; cau: Cot[] };
export const KY: Record<string, Ky> = {
  VSTEP: { de: DE_CHUNG, phan: [], cau: [...TN, ...NGHE, ...DOC, ...NOI, ['part', 'part_title', 'chu'], ['mind', 'mind_map', 'json'], ['task', 'task_name', 'chu'], ['min', 'minimum_words', 'so'], ['mins', 'task_minutes', 'so']] },
  APTIS: { de: DE_CHUNG, phan: ['core', 'reading', 'listening', 'writing', 'speaking'], cau: [['ten', 'title', 'chu'], ...TN, ...NGHE, ...DOC, ...NOI, ['first', 'first_sentence', 'chu'], ['items', 'items', 'json'], ['sit', 'situation', 'chu'], ['boxes', 'answer_boxes', 'json'], ['pics', 'pictures', 'json']] },
  TOEIC: { de: [...DE_CHUNG, ['scale', 'is_scaled', 'mot']], phan: ['listening', 'reading'], cau: [...TN, ...NGHE, ['para', 'paragraph_number', 'so'], ['pic', 'picture', 'chu'], ['t', 'focus', 'chu'], ['at', 'insert_position', 'so']] },
};
export const bangDe = (e: string) => e.toLowerCase() + '_tests', bangCau = (e: string) => e.toLowerCase() + '_questions';
export const TEN_KY = Object.keys(KY);
const COT_PHAN = (k: string) => (k === 'core' ? 'grammar_vocabulary' : k);

/* ---------- Kiểu cột, dùng cho câu lệnh ghi ---------- */
const SQL = { chu: 'text', so: 'int', json: 'json', mot: 'boolean', mot_chu: 'boolean', ds1: 'json' };
const cotRieng = (e: string): [string, string][] => (e === 'VSTEP' ? [['conversations', 'json'], ['talks', 'json'], ['passages', 'json'], ['sections', 'json']] : KY[e].phan.map((k) => [COT_PHAN(k), 'json'])) as [string, string][];
export const cotDe = (e: string): [string, string][] => [...KY[e].de.map((c) => [c[1], SQL[c[2]]] as [string, string]), ...cotRieng(e), ['section_order', 'text'], ['extra', 'json']];
export const cotCau = (e: string): [string, string][] => [['skill', 'text'], ['part_number', 'int'], ['group_number', 'int'], ['sort_order', 'int'], ['question_type', 'text'], ...KY[e].cau.map((c) => [c[1], SQL[c[2]]] as [string, string]), ['search_text', 'text'], ['extra', 'json']];

/* ---------- Một object ↔ các cột ---------- */
const LE = /[\0\ud800-\udfff]/u; /* cột text không nhận ký tự NUL, nửa ký tự */
const vua = (k: Cot[2], v: any) => (k === 'chu' ? typeof v === 'string' && !LE.test(v) : k === 'so' ? Number.isInteger(v) && Math.abs(v) < 2147483648 : k === 'mot' ? v === 1 : k === 'mot_chu' ? v === '1' : k === 'ds1' ? typeof v === 'string' : isO(v) || isA(v));
const vao = (k: Cot[2], v: any) => (k === 'mot' || k === 'mot_chu' ? true : k === 'ds1' ? [v] : v), ra = (k: Cot[2], v: any) => (k === 'mot' ? 1 : k === 'mot_chu' ? '1' : k === 'ds1' ? v[0] : v);
const co = (k: Cot[2], v: any) => (k === 'mot' || k === 'mot_chu' ? v === true : v !== null && v !== undefined);
/* C: các trường theo thứ tự quen. Trường lạ, sai kiểu thì vào extra; thứ tự khác quen thì ghi danh sách tên vào extra._keys */
function vaoCot(o: O, C: Cot[], dong: O) {
  const la: O = {}, T = new Map(C.map((c) => [c[0], c]));
  for (const k of Object.keys(o)) { const c = T.get(k); if (c && vua(c[2], o[k])) dong[c[1]] = vao(c[2], o[k]); else la[k] = o[k]; }
  const quen = C.filter((c) => co(c[2], dong[c[1]])).map((c) => c[0]).concat(Object.keys(la)), that = Object.keys(o);
  if (J(quen) !== J(that)) la._keys = that;
  dong.extra = Object.keys(la).length ? la : null;
}
function raCot(dong: O, C: Cot[]): O {
  const { _keys, ...la } = (dong.extra || {}) as O, o: O = {}; C.forEach((c) => { if (co(c[2], dong[c[1]])) o[c[0]] = ra(c[2], dong[c[1]]); }); Object.assign(o, la);
  return _keys ? Object.fromEntries((_keys as string[]).map((k) => [k, o[k]])) : o;
}

/* ---------- Chỗ đứng của câu: thứ tự trường, câu viết dạng danh sách hay object ---------- */
type Cho = { t: string[]; ds?: 1; loai: string };
const C5 = ['p', 'opts', 'a', 'ex', 'para', 'ev'], QT = ['kind', 'p', 'first', 'pics', 'sit', 'list', 'opts', 'a', 'items', 'boxes', 'prep', 'lim', 'sample', 'checks', 'ex', 'audio', 'script'], NOI_CAU = ['part', 'q', 'img', 'prep', 'lim', 'options', 'mind', 'sample'];
const CHO: Record<string, Cho> = {
  L1: { t: ['audio', 'p', 'opts', 'a', 'ex', 'script', 'ev'], ds: 1, loai: 'mc' }, L2: { t: ['p', 'opts', 'a', 'ex', 'ev'], ds: 1, loai: 'mc' }, R: { t: C5, ds: 1, loai: 'mc' }, W: { t: ['task', 'min', 'mins', 'prompt', 'checks', 'sample'], loai: 'write' }, S: { t: NOI_CAU, loai: 'speak' },
  cloze: { t: ['opts', 'a', 'ex'], ds: 1, loai: 'cloze' }, match: { t: ['p', 'letter', 'ex'], ds: 1, loai: 'match' }, mcq: { t: C5, ds: 1, loai: 'mc' }, sets: { t: ['p', 'opts', 'a', 'ex', 'at'], ds: 1, loai: 'mc' },
  mucNghe: { t: ['audio', 'script', 'q', 'img', 'opts', 'a', 'ex'], loai: 'mc' }, mucNoi: { t: NOI_CAU, loai: 'speak' }, qt: { t: QT, loai: '' }, de: { t: ['kind', 't', 'pic', 'audio', 'script', 'p', 'opts', 'a', 'para', 'ex', 'ev'], loai: 'mc' },
};
/* Cùng một ý mà app đặt tên khác nhau ở từng chỗ: đưa về một cột */
function cotCua(e: string, cho: string, kind: string): Cot[] {
  const K = new Map(KY[e].cau.map((c) => [c[0], c])), doi: Record<string, Cot> = {}, C = CHO[cho].t;
  if (/^(S|mucNoi|mucNghe)$/.test(cho)) doi.q = ['q', 'prompt', 'chu'];
  if (cho === 'S' || cho === 'mucNoi') { doi.options = ['options', 'options', 'json']; if (e === 'APTIS') doi.img = ['img', 'pictures', 'ds1']; }
  if (cho === 'mucNghe' && e === 'APTIS') doi.img = ['img', 'pictures', 'ds1'];
  if (cho === 'W') doi.prompt = ['prompt', 'prompt', 'chu'];
  if (kind === 'pic') { doi.q = ['q', 'prompt', 'chu']; if (K.has('ten')) doi.p = ['p', 'title', 'chu']; } if (kind === 'lm') doi.list = ['list', 'options', 'json']; /* câu tả tranh có cả tên câu (p) lẫn lời hỏi (q); câu ghép chọn từ danh sách list */
  const T = kind === 'pic' ? ['kind', ...(doi.p ? ['p'] : []), 'q', 'pics', ...C.slice(4)] : (cho === 'de' && kind ? ['kind', 't', 'pic', ...QT.slice(1)] : C).filter((k) => kind !== 'lm' || k !== 'opts');
  return T.map((k) => doi[k] || (K.get(k) as Cot)).filter(Boolean);
}

class Lech extends Error {} /* đề có chỗ không theo mẫu: giữ bản gốc */
function vaoCau(e: string, cho: string, q: any, noi: O): O {
  const C = CHO[cho], d: O = { ...noi }; let o = q;
  if (C.ds) { if (!isA(q) || q.length > C.t.length) throw new Lech(); o = Object.fromEntries(q.map((v: any, i: number) => [C.t[i], v])); } else if (!isO(q) || '_keys' in q) throw new Lech();
  const kind = typeof o.kind === 'string' && o.kind && !LE.test(o.kind) ? o.kind : '', { kind: _k, ...con } = o; if ('kind' in o && !kind) throw new Lech();
  vaoCot(kind ? con : o, cotCua(e, cho, kind), d); d.question_type = kind || C.loai;
  if (kind && (kind === C.loai || Object.keys(o)[0] !== 'kind')) d.extra = { ...(d.extra || {}), kind };
  if (C.ds && d.extra?._keys) throw new Lech();
  d.search_text = chuTrong(q); return d;
}
function raCau(e: string, cho: string, d: O): any {
  const C = CHO[cho]; let kind = d.question_type === C.loai ? '' : d.question_type, dong = d, sau = false;
  if (d.extra && 'kind' in d.extra) { const { kind: k, ...con } = d.extra; kind = k; sau = k !== C.loai; dong = { ...d, extra: con }; }
  const o = raCot(dong, cotCua(e, cho, kind));
  if (C.ds) { const L: any[] = []; C.t.forEach((k, i) => { if (k in o) L[i] = o[k]; }); return L; }
  return kind ? (sau ? { ...o, kind } : { kind, ...o }) : o;
}

/* ---------- Cả đề ↔ một dòng đề, các dòng câu ---------- */
export type DeCot = { dong: O; cau: O[] };
const choPhan = (P: O, ten: string) => (ten === 'items' ? (P.type === 'speak' ? 'mucNoi' : 'mucNghe') : P.type === 'cloze' ? 'cloze' : P.type === 'match' ? 'match' : P.type === 'mcq' || P.type === 'mcq1' ? 'mcq' : 'qt');
const VIET = ['min', 'prompt', 'checks', 'sample'], RIENG = ['passage', 'qs', 'stages', '_viet'];
/* Thứ tự trường app vẫn viết trong một đề; đề viết khác thứ tự này thì nhớ ở extra._keys */
const THU: Record<string, string> = { de: 'id course exam skill free title mins level desc passage', thi: 'id course exam src fixed no level title theme L R W S', thiAPTIS: 'id exam course src fixed no title theme', thiTOEIC: 'id no exam course level scale title theme' };
const xepTruong = (e: string, loai: string, r: O): O => { const T = (THU[loai + e] || THU[loai]).split(' ').filter((k) => k in r); return Object.fromEntries([...T, ...Object.keys(r).filter((k) => !T.includes(k))].map((k) => [k, r[k]])); };
function tachTheoCot(e: string, loai: string, t: O): DeCot {
  const cau: O[] = [], dong: O = {}, noi = (skill: string, part_number: number, group_number: number, sort_order: number) => ({ skill, part_number, group_number, sort_order });
  /* chung: bài đọc, đoạn nghe nhiều câu dùng chung. Chữ của nó gom vào câu đầu nhóm để ô tìm trong admin vẫn thấy */
  const ds = (L: any, cho: string, skill: string, part: number, nhom = 0, chung?: O): number => { if (!isA(L)) throw new Lech(); L.forEach((q, i) => { const c = vaoCau(e, cho, q, noi(skill, part, nhom, i)); if (chung && !i) c.search_text = (c.search_text + ' ' + chuTrong({ ...chung, qs: 0 })).trim(); cau.push(c); }); return L.length; };
  const boNhom = (L: any, cho: string, skill: string, part: number) => { if (!isA(L)) throw new Lech(); return L.map((z, g) => { if (!isO(z)) throw new Lech(); return { ...z, qs: ds(z.qs, cho, skill, part, g + 1, z) }; }); };
  const { id, course, exam, L, R, W, S, secs, ...dau } = t; const con: O = { ...dau }; ['conversations', 'talks', 'passages', 'sections'].forEach((k) => { if (k in con) throw new Lech(); });
  if (loai === 'thi' && L !== undefined) {
    if (e !== 'VSTEP' || secs !== undefined || J(Object.keys(L)) !== '["p1","p2","p3"]') throw new Lech();
    ds(L.p1, 'L1', 'listening', 1); dong.conversations = boNhom(L.p2, 'L2', 'listening', 2); dong.talks = boNhom(L.p3, 'L2', 'listening', 3); dong.passages = isA(R) ? R.map((z: any, g: number) => ({ ...z, qs: ds(z.qs, 'R', 'reading', g + 1, 0, z) })) : [];
    if (!isA(W) || !isA(S)) throw new Lech(); W.forEach((q: any, i: number) => cau.push(vaoCau(e, 'W', q, noi('writing', i + 1, 0, i)))); S.forEach((q: any, i: number) => cau.push(vaoCau(e, 'S', q, noi('speaking', +(/Part (\d)/.exec(q?.part || '') || [0, 1])[1], 0, i))));
  } else if (loai === 'thi') {
    if (!isA(secs)) throw new Lech(); const la: O = {}; dong.section_order = secs.map((s: any) => s.k).join(',');
    secs.forEach((s: any) => {
      if (Object.keys(s)[0] !== 'k' || !/^[a-z]+$/.test(s.k) || la[s.k]) throw new Lech(); const { k, ...sau } = s;
      sau.parts = s.parts.map((P: O, i: number) => {
        const P2: O = { ...P };
        if (P.sets) { let tron = true; P2.sets = P.sets.map((z: O, g: number) => {
          const { qs, ...chung } = z, n = ds(qs, 'sets', k, i + 1, g + 1, chung);
          /* Nhóm chỉ có một câu: đoạn nghe, tranh là của riêng câu đó nên nằm ở dòng của câu */
          if (n === 1 && e === 'TOEIC') { const c = cau[cau.length - 1], thu = { ...c }; for (const [a, b] of SET1) if (typeof chung[a] === 'string' && !LE.test(chung[a]) && chung[a]) { thu[b] = chung[a]; delete chung[a]; } if (J(gopNhom({ ...chung, qs: 1 }, thu, raCau(e, 'sets', { ...thu, audio: null, script: null, picture: null }))) === J(z)) { cau[cau.length - 1] = thu; if (Object.keys(chung).length) tron = false; return { ...chung, qs: 1 }; } }
          tron = false; return { ...z, qs: n }; }); if (tron && P2.sets.length) P2.sets = P2.sets.length; }
        else for (const n of ['qs', 'items']) if (n in P) P2[n] = ds(P[n], choPhan(P, n), k, i + 1);
        return P2; });
      la[k] = sau;
    });
    if (e === 'VSTEP') dong.sections = la; else { const le: O = {}; Object.keys(la).forEach((k) => { if (KY[e].phan.includes(k)) dong[COT_PHAN(k)] = la[k]; else le[k] = la[k]; }); if (Object.keys(le).length) con._sections = le; }
  } else {
    if (L ?? R ?? W ?? S ?? secs) throw new Lech();
    const khoi = (b: O, skill: string, part: number): O => {
      const r: O = { ...b };
      if (skill === 'writing' && 'prompt' in b && !b.qs && !b.stages && e === 'VSTEP') { const o: O = {}; VIET.forEach((k) => { if (k in b) { o[k] = b[k]; delete r[k]; } }); cau.push(vaoCau(e, 'W', o, noi(skill, part, 0, 0))); r._viet = Object.keys(b); return r; }
      if ('qs' in b) r.qs = ds(b.qs, 'de', skill, part, 0, { passage: b.passage }); if ('stages' in b) r.stages = ds(b.stages, 'mucNoi', skill, part); if ('qs' in b && 'stages' in b) throw new Lech(); return r; };
    if (con.blocks) con.blocks = con.blocks.map((b: O, i: number) => khoi(b, String(b.skill), i + 1));
    else { const x = khoi(con, String(con.skill), 1); if (x._viet) x._viet = 1; const goi = Object.fromEntries(RIENG.filter((k) => k in x).map((k) => [k, x[k]])); con.blocks = [goi]; [...RIENG, ...(x._viet ? VIET : [])].forEach((k) => { delete con[k]; }); if (con.skill === 'mixed') throw new Lech(); } /* đề một kỹ năng: cả đề là một phần */
  }
  if ((exam !== undefined && exam !== e) || (course !== undefined && course !== chu(course, 80))) throw new Lech();
  vaoCot(con, KY[e].de, dong); const le: O = { ...(dong.extra || {}) }; delete le._keys; dong.extra = Object.keys(le).length ? le : null;
  const that = Object.keys(t); if (J(Object.keys(ghepCot(e, loai, { ...dong, code: id, course: course || '' }, cau))) !== J(that)) dong.extra = { ...le, _keys: that };
  return { dong, cau };
}
const SET1 = [['audio', 'audio'], ['pic', 'picture'], ['tr', 'script']] as const;
/* Trả đoạn nghe, tranh về cho nhóm một câu; tr đứng sau tranh, bảng, trước văn bản như app vẫn viết */
function gopNhom(z: O, c: O, q: any): O { const { qs: _q, docs, ...chung } = z, r: O = {}; if (c.audio) r.audio = c.audio; if (c.picture) r.pic = c.picture; Object.assign(r, chung); if (c.script) r.tr = c.script; if (docs !== undefined) r.docs = docs; r.qs = [q]; return r; }

export function tachCot(loai: string, t: O): { exam: string } & DeCot {
  const e = kyThiCua(t) || 'VSTEP'; /* xuất bản, nhập từ file đều đòi đề ghi kỳ thi (kho.ts); chỉ dùng lại bản xuất bản cũ mới gặp đề chưa ghi, app vẫn coi là VSTEP */
  try { const x = tachTheoCot(e, loai, t); if (J(ghepCot(e, loai, { ...x.dong, code: t.id, course: t.course || '' }, x.cau)) === J(t)) return { exam: e, ...x }; } catch { /* không theo mẫu: giữ bản gốc ở dưới */ }
  const g = tachDe(t), dong: O = {}; vaoCot({ skill: t.skill, title: t.title, level: t.level }, KY[e].de, dong); dong.extra = { _goc: g.data };
  return { exam: e, dong, cau: g.cau.map((x, i) => ({ skill: '', part_number: 0, group_number: 0, sort_order: i, question_type: typeof x.data?.kind === 'string' && !LE.test(x.data.kind) ? x.data.kind : '', search_text: chuTrong(x.data), extra: { _goc: { duong: x.duong, data: x.data } } })) };
}
/* d: dòng đề kèm code, course (mã khóa đang nối); cau: các dòng câu của đề, xếp theo part_number, group_number, sort_order */
export function ghepCot(e: string, loai: string, d: O, cau: O[]): any {
  if (d.extra?._goc) return ghepDe(d.extra._goc, cau.map((c) => c.extra._goc));
  const { _keys, course: khoaLe, _sections, ...la } = (d.extra || {}) as O, o: O = raCot({ ...d, extra: Object.keys(la).length ? la : null }, KY[e].de), M = new Map<string, O[]>();
  cau.forEach((c) => { const k = `${c.skill}/${c.part_number}/${c.group_number}`, L = M.get(k); if (L) L.push(c); else M.set(k, [c]); });
  const lay = (cho: string, k: string, p: number, g = 0) => (M.get(`${k}/${p}/${g}`) || []).map((c) => raCau(e, cho, c)), nhom = (L: any[], cho: string, k: string, p: number) => (L || []).map((z, g) => ({ ...z, qs: lay(cho, k, p, g + 1) }));
  const r: O = { id: d.code, course: khoaLe ?? d.course ?? '', exam: e, ...o };
  if (loai === 'thi' && d.section_order === null || loai === 'thi' && d.section_order === undefined) {
    r.L = { p1: lay('L1', 'listening', 1), p2: nhom(d.conversations, 'L2', 'listening', 2), p3: nhom(d.talks, 'L2', 'listening', 3) }; r.R = (d.passages || []).map((z: O, g: number) => ({ ...z, qs: lay('R', 'reading', g + 1) }));
    const theo = (k: string) => cau.filter((c) => c.skill === k).sort((a, b) => a.sort_order - b.sort_order); r.W = theo('writing').map((c) => raCau(e, 'W', c)); r.S = theo('speaking').map((c) => raCau(e, 'S', c));
  } else if (loai === 'thi') r.secs = String(d.section_order).split(',').filter(Boolean).map((k) => {
    const s = e === 'VSTEP' ? d.sections[k] : KY[e].phan.includes(k) ? d[COT_PHAN(k)] : _sections[k];
    return { k, ...s, parts: s.parts.map((P: O, i: number) => { const P2 = { ...P };
      if (P.sets !== undefined) P2.sets = (typeof P.sets === 'number' ? Array.from({ length: P.sets }, () => ({ qs: 1 })) : P.sets).map((z: O, g: number) => { const L = M.get(`${k}/${i + 1}/${g + 1}`) || []; return e === 'TOEIC' && L.length === 1 && (L[0].audio || L[0].picture || L[0].script) ? gopNhom(z, L[0], raCau(e, 'sets', { ...L[0], audio: null, script: null, picture: null })) : { ...z, qs: L.map((c) => raCau(e, 'sets', c)) }; });
      else for (const n of ['qs', 'items']) if (n in P) P2[n] = lay(choPhan(P, n), k, i + 1);
      return P2; }) }; });
  else {
    const khoi = (b: O, skill: string, part: number): O => { const { _viet, ...x } = b; if (_viet) { Object.assign(x, lay('W', skill, part)[0]); return Object.fromEntries((_viet as string[]).map((k) => [k, x[k]])); } if ('qs' in b) x.qs = lay('de', skill, part); if ('stages' in b) x.stages = lay('mucNoi', skill, part); return x; };
    if (r.skill === 'mixed') r.blocks = (r.blocks || []).map((b: O, i: number) => khoi(b, String(b.skill), i + 1));
    else { const { blocks, ...x } = r, b = (blocks || [{}])[0]; Object.assign(x, b._viet ? lay('W', String(r.skill), 1)[0] : khoi(b, String(r.skill), 1)); return _keys ? Object.fromEntries((_keys as string[]).map((k) => [k, x[k]])) : xepTruong(e, loai, x); }
  }
  if (_keys) return Object.fromEntries((_keys as string[]).map((k) => [k, r[k]]));
  return xepTruong(e, loai, r);
}
/* Chỗ của từng câu trong đề, để kết quả tìm mở đúng ô trong trình soạn: 'secs/0/parts/1/qs', câu thứ mấy */
export function choCau(e: string, d: O, c: O): { duong: string; pos: number } {
  if (c.extra?._goc) return { duong: c.extra._goc.duong, pos: -1 };
  const p = c.part_number - 1, g = c.group_number - 1, pos = c.sort_order;
  if (d.test_type === 'de') { const x = d.skill === 'mixed' ? `blocks/${p}/` : '', b = (d.practice_parts || [])[p] || {}; return { duong: x + (b?.stages !== undefined ? 'stages' : 'qs'), pos }; }
  if (!d.section_order) return { duong: c.skill === 'writing' ? 'W' : c.skill === 'speaking' ? 'S' : c.skill === 'reading' ? `R/${p}/qs` : c.part_number === 1 ? 'L/p1' : `L/p${c.part_number}/${g}/qs`, pos };
  const i = String(d.section_order).split(',').indexOf(c.skill), s = e === 'VSTEP' ? d.sections?.[c.skill] : d[COT_PHAN(c.skill)] || d.extra?._sections?.[c.skill], P = s?.parts?.[p] || {};
  return { duong: `secs/${i}/parts/${p}/` + (c.group_number ? `sets/${g}/qs` : P.items !== undefined ? 'items' : 'qs'), pos };
}

/* ---------- Câu lệnh dùng chung cho ba kỳ thi ---------- */
type Db = { query: (s: string, v?: any[]) => Promise<{ rows: any[] }> };
/* Đầu mục của mọi đề, đủ ba kỳ thi */
export const MOI_DE = '(' + TEN_KY.map((e) => `select '${e}' exam, id, test_type, code, sort_order, skill, title, course_id, last_changed_version, updated_by, updated_at from ${bangDe(e)}`).join(' union all ') + ')';
export async function docDeSql(c: Db, loai: string, ids?: string[]): Promise<Record<string, any>> {
  const D: any[] = [], v = ids ? [loai, ids] : [loai], w = 't.test_type = $1' + (ids ? ' and t.code = any($2)' : '');
  for (const e of TEN_KY) {
    const T = (await c.query(`select t.*, k.code course from ${bangDe(e)} t left join courses k on k.id = t.course_id where ${w}`, v)).rows; if (!T.length) continue;
    const M = new Map<string, any[]>(T.map((t) => [t.id, []])); (await c.query(`select q.* from ${bangCau(e)} q join ${bangDe(e)} t on t.id = q.test_id where ${w} order by q.test_id, q.part_number, q.group_number, q.sort_order`, v)).rows.forEach((q) => M.get(q.test_id)!.push(q));
    T.forEach((t) => D.push({ t, data: ghepCot(e, loai, t, M.get(t.id)!) }));
  }
  D.sort((a, b) => a.t.sort_order - b.t.sort_order || (a.t.code < b.t.code ? -1 : 1)); return Object.fromEntries(D.map((x) => [x.t.code, x.data]));
}
export type DeGhi = { id: string; loai: string; code: string; pos: number; khoa: string; rev: number; by: string; at?: any } & ReturnType<typeof tachCot>;
/* Ghi đề mới: bản cũ (nếu có) đã được xóa trước đó trong cùng giao dịch, id và chỗ đứng cũ giữ nguyên ở L */
export async function ghiDeSql(c: Db, L: DeGhi[]) {
  const DAU = 'id uuid, test_type text, code text, sort_order int, khoa text, last_changed_version bigint, updated_by text, updated_at timestamptz';
  for (const e of TEN_KY) {
    const X = L.filter((x) => x.exam === e); if (!X.length) continue; const C = cotDe(e), ten = C.map((x) => x[0]);
    await c.query(`insert into ${bangDe(e)} (id, test_type, code, sort_order, course_id, last_changed_version, updated_by, updated_at, ${ten.join(', ')}) select x.id, x.test_type, x.code, x.sort_order, k.id, x.last_changed_version, x.updated_by, coalesce(x.updated_at, now()), ${C.map(([n, k]) => (k === 'boolean' ? `coalesce(x.${n}, false)` : 'x.' + n)).join(', ')} from json_to_recordset($1) as x(${DAU}, ${C.map((x) => x.join(' ')).join(', ')}) left join courses k on k.code = x.khoa`, [J(X.map((x) => ({ ...x.dong, id: x.id, test_type: x.loai, code: x.code, sort_order: x.pos, khoa: x.khoa, last_changed_version: x.rev, updated_by: x.by, updated_at: x.at })))]);
    const Q = X.flatMap((x) => x.cau.map((q) => ({ ...q, test_id: x.id }))), K = cotCau(e), cot = K.map((x) => x[0]).join(', ');
    for (let i = 0; i < Q.length; i += 1500) await c.query(`insert into ${bangCau(e)} (test_id, ${cot}) select x.test_id, ${K.map((x) => 'x.' + x[0]).join(', ')} from json_to_recordset($1) as x(test_id uuid, ${K.map((x) => x.join(' ')).join(', ')})`, [J(Q.slice(i, i + 1500))]);
    await ghiKhoaLe(c, e, X.filter((x) => x.khoa).map((x) => [x.id, x.khoa]));
  }
}
const THEM_KHOA = "(select json_object_agg(y.k, y.v) from (select 'course' k, to_json(x.khoa) v union all select key, value from json_each(coalesce(t.extra, '{}'::json)) where key <> 'course') y)";
const BOT_KHOA = "(select json_object_agg(key, value) from json_each(t.extra) where key <> 'course')";
/* Mã khóa của đề nằm ở course_id. Khóa chưa có trong database thì mã đó nhớ ở extra.course, có khóa rồi thì nối lại */
async function ghiKhoaLe(c: Db, e: string, L: [string, string][]) { if (L.length) await c.query(`update ${bangDe(e)} t set extra = ${THEM_KHOA} from json_to_recordset($1) as x(id uuid, khoa text) where t.id = x.id and t.course_id is null`, [JSON.stringify(L.map(([id, khoa]) => ({ id, khoa })))]); }
export async function truocXoaKhoa(c: Db, khoa: string[]) { for (const e of TEN_KY) await c.query(`update ${bangDe(e)} t set extra = ${THEM_KHOA} from (select id, code khoa from courses where code = any($1)) x where t.course_id = x.id`, [khoa]); }
export async function noiKhoa(c: Db, khoa: string[]) { for (const e of TEN_KY) await c.query(`update ${bangDe(e)} t set course_id = k.id, extra = ${BOT_KHOA} from courses k where t.course_id is null and k.code = any($1) and t.extra ->> 'course' = k.code`, [khoa]); }
/* Xóa đề theo 'de:<mã>', 'thi:<mã>', ở bất cứ kỳ thi nào (đề đổi kỳ thi thì bản cũ nằm ở bảng khác). Trả id, chỗ đứng cũ */
export async function xoaDeSql(c: Db, us: string[]): Promise<{ u: string; id: string; pos: number }[]> { const R: any[] = []; for (const e of TEN_KY) R.push(...(await c.query(`delete from ${bangDe(e)} where test_type || ':' || code = any($1) returning test_type || ':' || code u, id, sort_order pos`, [us])).rows); return R; }
