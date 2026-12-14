'use client';
/* Trình sửa chung: vẽ mọi kiểu dữ liệu nội dung thành bảng / danh sách / biểu mẫu (giống admin cũ).
   Mỗi phần nhận (khóa dữ liệu, đường dẫn) và tự đọc/ghi bản làm việc qua useContent(). */
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import type { ContentKey } from '@/lib/content/keys';
import type { Json, JsonObject, Path, Scalar } from '@/lib/content/types';
import { isObj, isScalar } from '@/lib/content/types';
import { F, KEY_HELP, KEY_NAME, KIND, SKILL, WIDE } from '@/lib/schema/labels';
import { SEC } from '@/lib/schema/sections';
import { blank, clone, fieldLabel, fixedKeys, isMap, keyLabel, match, pat, summary, titleOf, tupleLabels, uniqId, type LabelCtx } from '@/lib/schema/paths';
import { enumOf, TOURISH } from '@/lib/schema/enums';
import { editHref } from '@/lib/schema/routes';
import { money } from '@/lib/format/money';
import { Icon } from '@/components/ui/icons';
import { useFeedback } from '@/components/ui/feedback';
import { useContent } from '@/state/ContentProvider';
import { FieldInput } from './FieldInput';

export const useLabelCtx = (): LabelCtx => {
  const s = useContent();
  return { buddies: s.W.BUDDIES as JsonObject, courses: s.W.COURSES as Json[], modules: s.W.MODULES as JsonObject };
};

/** Ô có nhãn */
export function Field({ k: key, path, name, v, label }: { k: ContentKey; path: Path; name: string | number; v: Scalar; label: string }) {
  const n = String(name);
  const cls = 'ad-f' + (typeof v === 'boolean' ? ' sw' : '') + (typeof v === 'string' && WIDE.includes(n) && v.length > 36 ? ' wide' : '');
  return (
    <div className={cls}>
      <label>{typeof v === 'boolean' ? '' : label}</label>
      <FieldInput k={key} path={path} v={v} name={name} label={label} />
      {n === 'id' && <small className="ad-hint">{/^GUIDEBOOK/.test(key) ? 'Mã dùng cho link và tên ảnh chụp, hạn chế đổi.' : 'Mã dùng để lưu tiến độ học viên, hạn chế đổi.'}</small>}
    </div>
  );
}

/** Thao tác trên một dòng: lên, xuống, nhân bản, xóa */
export function useListActions(key: ContentKey, path: Path) {
  const store = useContent();
  const { confirm } = useFeedback();
  const router = useRouter();
  const arr = () => (store.get(key, path) as Json[]) || [];
  return {
    move: (i: number, d: -1 | 1) => store.update(key, path, (a) => { const c = (a as Json[]).slice(); [c[i], c[i + d]] = [c[i + d], c[i]]; return c; }),
    dup: (i: number, go?: boolean) => {
      const a = arr(), cp = clone(a[i]);
      if (isObj(cp) && cp.id !== undefined) cp.id = uniqId(a, String(cp.id));
      store.update(key, path, (x) => { const c = (x as Json[]).slice(); c.splice(i + 1, 0, cp); return c; });
      if (go) router.push(editHref(key, path.concat(i + 1)));
    },
    del: async (i: number, go?: boolean) => {
      const name = titleOf(arr()[i], i);
      if (!(await confirm({ title: 'Xóa mục này?', text: <p>“{name}” sẽ bị xóa khỏi bản làm việc. Bạn vẫn có thể bấm Hoàn tác trước khi lưu.</p>, ok: 'Xóa' }))) return;
      store.update(key, path, (x) => { const c = (x as Json[]).slice(); c.splice(i, 1); return c; });
      if (go) router.push(editHref(key, path));
    },
    /** Thêm mục mới theo khung của mục mẫu (from), mở trang sửa nếu là mục phức tạp */
    add: (opt: { type?: 'string' | 'number'; from?: string } = {}) => {
      const a = arr();
      let item: Json;
      if (opt.type) item = opt.type === 'number' ? 0 : '';
      else {
        const src = opt.from != null ? a.find((r) => isObj(r) && (r.kind === opt.from || r.skill === opt.from)) : a[0];
        item = src !== undefined ? blank(src) : '';
        if (isObj(item) && item.id !== undefined) item.id = uniqId(a, String((isObj(src) && src.id) || 'moi'));
        if (isObj(item) && typeof item.no === 'number') item.no = a.length + 1;
      }
      store.update(key, path, (x) => ((x as Json[]) || []).concat([item]));
      if (!isScalar(item) && !(Array.isArray(item) && item.every(isScalar) && item.length <= 4)) router.push(editHref(key, path.concat(a.length)));
    }
  };
}

export function RowActs({ i, n, acts }: { i: number; n: number; acts: ReturnType<typeof useListActions> }) {
  return (<>
    <button className="ad-ib" disabled={!i} aria-label="Lên" onClick={() => acts.move(i, -1)}><Icon name="up" /></button>
    <button className="ad-ib" disabled={i >= n - 1} aria-label="Xuống" onClick={() => acts.move(i, 1)}><Icon name="down" /></button>
    <button className="ad-ib" aria-label="Nhân bản" onClick={() => acts.dup(i)}><Icon name="copy" /></button>
    <button className="ad-ib danger" aria-label="Xóa" onClick={() => acts.del(i)}><Icon name="trash" /></button>
  </>);
}

/** Danh sách giá trị đơn (mỗi dòng một mục) */
export function ScalarList({ k: key, path, arr, label }: { k: ContentKey; path: Path; arr: Scalar[]; label: string }) {
  const acts = useListActions(key, path);
  const ty = typeof (arr[0] == null ? '' : arr[0]);
  return (
    <div className="ad-list">
      {arr.map((v, i) => (
        <div className="ad-li" key={i}><span className="ad-n">{i + 1}</span><FieldInput k={key} path={path.concat(i)} v={v} name="" label={label} /><span className="ad-acts"><RowActs i={i} n={arr.length} acts={acts} /></span></div>
      ))}
      <button className="ad-btn ghost sm" onClick={() => acts.add({ type: ty === 'number' ? 'number' : 'string' })}><Icon name="plus" /> Thêm dòng</button>
    </div>
  );
}

/** Phương án + đáp án đúng (câu trắc nghiệm) */
export function Answers({ k: key, path, opts, aPath, a }: { k: ContentKey; path: Path; opts: Scalar[]; aPath: Path; a: number }) {
  const store = useContent();
  const acts = useListActions(key, path);
  const name = 'r' + JSON.stringify(aPath);
  return (
    <div className="ad-f wide"><label>Phương án <small>· chọn ô tròn ở phương án đúng</small></label>
      <div className="ad-list ad-opts">
        {opts.map((o, i) => (
          <div className="ad-li" key={i}>
            <label className="ad-rad" title="Đáp án đúng"><input type="radio" name={name} value={i} checked={a === i} onChange={() => store.set(key, aPath, i)} /><span>{'ABCDEFGH'[i]}</span></label>
            <FieldInput k={key} path={path.concat(i)} v={o} name="" label="" />
            <span className="ad-acts"><RowActs i={i} n={opts.length} acts={acts} /></span>
          </div>
        ))}
        <button className="ad-btn ghost sm" onClick={() => acts.add({ type: 'string' })}><Icon name="plus" /> Thêm phương án</button>
      </div>
    </div>
  );
}

/** Bảng các mục con (mảng đối tượng hoặc bộ giá trị) */
export function DataTable({ k: key, path, arr, one, cols: colsOpt }: { k: ContentKey; path: Path; arr: Json[]; one?: string; cols?: string[] }) {
  const store = useContent();
  const lc = useLabelCtx();
  const acts = useListActions(key, path);
  const [fq, setFq] = useState('');
  const lab = arr.length && Array.isArray(arr[0]) ? tupleLabels(key, path.concat(0)) : null;
  const inlineTuple = !!arr.length && Array.isArray(arr[0]) && arr.every((r) => Array.isArray(r) && r.every(isScalar)) && (arr[0] as Json[]).length <= 4;
  const sec = !path.length ? SEC[key] : null;
  const objs = !!arr.length && isObj(arr[0]);
  let cols = colsOpt || sec?.cols;
  if (!cols && objs) cols = Object.keys(arr[0] as JsonObject).filter((c) => isScalar((arr[0] as JsonObject)[c])).slice(0, 4);
  const q = fq.toLowerCase();
  const rows = arr.map((r, i) => [r, i] as const).filter(([r]) => !q || JSON.stringify(r).toLowerCase().includes(q));
  const discs = sec?.disc ? [...new Set(arr.map((r) => String((r as JsonObject)[sec.disc!])))] : objs && (arr[0] as JsonObject).kind ? [...new Set(arr.map((r) => String((r as JsonObject).kind)))] : null;
  const head = inlineTuple ? (lab || (arr[0] as Json[]).map((_, i) => 'Cột ' + (i + 1))).slice(0, (arr[0] as Json[]).length)
    : objs ? cols!.map((c) => fieldLabel(key, path.concat(0), c, lc)) : [lab ? lab[0] : 'Nội dung'];
  const cell = (r: JsonObject, c: string): string => {
    const v = r[c];
    if (c === 'skill') return SKILL[String(v)] || String(v);
    if (c === 'kind') return KIND[String(v)] || String(v);
    if (TOURISH(key)) { const en = enumOf(key, c, { courses: store.W.COURSES })[1]; if (en) return en[String(v)] || String(v ?? ''); }
    if (typeof v === 'number' && /price/i.test(c)) return money(v);
    if (c === 'a' && typeof v === 'number') return 'ABCDEFGH'[v] || String(v);
    return v == null ? '' : String(v).slice(0, 80);
  };
  return (
    <div className="ad-tbl-wrap">
      <div className="ad-tbar">
        {arr.length > 8 && <label className="ad-tsearch"><Icon name="search" /><input placeholder={`Lọc ${arr.length} mục…`} value={fq} onChange={(e) => setFq(e.target.value)} /></label>}
        <span className="ad-cnt">{rows.length}{q ? '/' + arr.length : ''} mục</span>
        {discs && discs.length > 1
          ? <div className="ad-add"><span>Thêm:</span>{discs.map((d) => <button key={d} className="ad-btn ghost sm" onClick={() => acts.add({ from: d })}><Icon name="plus" /> {(sec?.disc === 'skill' ? SKILL[d] : KIND[d]) || d}</button>)}</div>
          : <button className="ad-btn ghost sm" onClick={() => acts.add()}><Icon name="plus" /> Thêm {one || sec?.one || 'mục'}</button>}
      </div>
      <div className="ad-scroll" tabIndex={0} role="region" aria-label="Bảng, cuộn ngang để xem thêm">
        <table className="ad-tbl">
          <thead><tr><th className="n">#</th>{head.map((h, j) => <th key={j}>{h}</th>)}<th className="act"><span className="vh">Thao tác</span></th></tr></thead>
          <tbody>
            {rows.map(([r, i]) => {
              const link = editHref(key, path.concat(i));
              return (
                <tr key={i}>
                  <td className="n">{i + 1}</td>
                  {inlineTuple ? (r as Scalar[]).map((v, j) => <td key={j}><FieldInput k={key} path={path.concat(i, j)} v={v} name="" label={head[j]} /></td>)
                    : objs ? cols!.map((c, j) => {
                      const ro = r as JsonObject;
                      return <td key={c}>{j === 0 ? <Link href={link}>{cell(ro, c) || <i className="ad-mute">(trống)</i>}</Link> : typeof ro[c] === 'boolean' ? (ro[c] ? <Icon name="check" /> : '–') : cell(ro, c)}</td>;
                    }) : <td><Link href={link}>{titleOf(r, i)}</Link></td>}
                  <td className="act">{!inlineTuple && <Link className="ad-ib" href={link} aria-label="Sửa"><Icon name="edit" /></Link>}<RowActs i={i} n={arr.length} acts={acts} /></td>
                </tr>
              );
            })}
            {!rows.length && <tr><td colSpan={head.length + 2} className="ad-empty">{q ? 'Không có mục nào khớp bộ lọc.' : 'Chưa có mục nào.'}</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** Map: khóa → giá trị */
export function MapView({ k: key, path, obj }: { k: ContentKey; path: Path; obj: JsonObject }) {
  const store = useContent();
  const lc = useLabelCtx();
  const { confirm, toast } = useFeedback();
  const [nk, setNk] = useState('');
  const ks = Object.keys(obj), vals = Object.values(obj), fixed = fixedKeys(key, path);
  const scal = vals.every(isScalar), strList = vals.every((v) => Array.isArray(v) && v.every((x) => typeof x === 'string'));
  const delKey = async (k: string) => {
    if (!(await confirm({ title: 'Xóa mục này?', text: <p>“{keyLabel(key, path, k, lc)}” sẽ bị xóa khỏi bản làm việc.</p>, ok: 'Xóa' }))) return;
    store.update(key, path, (o) => { const c = { ...(o as JsonObject) }; delete c[k]; return c; });
  };
  const addKey = () => {
    const k = nk.trim(); if (!k) return; if (k in obj) { toast('Khóa này đã có'); return; }
    store.update(key, path, (o) => ({ ...(o as JsonObject), [k]: vals.length ? blank(vals[0]) : '' })); setNk('');
  };
  const addK = fixed ? null : (
    <div className="ad-addkey"><input className="ad-in" placeholder="Khóa mới" aria-label="Khóa mới" value={nk} onChange={(e) => setNk(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') addKey(); }} /><button className="ad-btn ghost sm" onClick={addKey}><Icon name="plus" /> Thêm</button></div>
  );
  const del = (k: string) => (fixed ? null : <button className="ad-ib danger" aria-label="Xóa" onClick={() => delKey(k)}><Icon name="trash" /></button>);
  if (scal) return (
    <div className="ad-tbl-wrap"><div className="ad-scroll" tabIndex={0} role="region" aria-label="Bảng, cuộn ngang để xem thêm"><table className="ad-tbl">
      <thead><tr><th>Khóa</th><th>Giá trị</th><th className="act" /></tr></thead>
      <tbody>{ks.map((k) => <tr key={k}><td><b>{keyLabel(key, path, k, lc)}</b></td><td><FieldInput k={key} path={path.concat(k)} v={obj[k] as Scalar} name={k} label={k} /></td><td className="act">{del(k)}</td></tr>)}</tbody>
    </table></div>{addK}</div>
  );
  if (strList && (match('BUDDIES.*.lines', pat(key, path)) || match('BUBBLES.*', pat(key, path)))) return (
    <div className="ad-groups">{ks.map((k) => (
      <details className="ad-grp" key={k} open={ks.length < 4}><summary><b>{keyLabel(key, path, k, lc)}</b><span className="ad-cnt">{(obj[k] as Json[]).length} câu</span></summary>
        <ScalarList k={key} path={path.concat(k)} arr={obj[k] as Scalar[]} label="" /></details>
    ))}</div>
  );
  const v0 = vals[0];
  const cols = isObj(v0) ? Object.keys(v0).filter((c) => isScalar(v0[c])).slice(0, 3) : [];
  const sec = !path.length ? SEC[key] : null; const C = sec?.cols || cols;
  return (
    <div className="ad-tbl-wrap"><div className="ad-scroll" tabIndex={0} role="region" aria-label="Bảng, cuộn ngang để xem thêm"><table className="ad-tbl">
      <thead><tr><th>Mục</th>{C.map((c) => <th key={c}>{F[c] || c}</th>)}{!C.length && <th>Tóm tắt</th>}<th className="act" /></tr></thead>
      <tbody>{ks.map((k) => {
        const v = obj[k], link = editHref(key, path.concat(k)), o = isObj(v) ? v : {};
        return (<tr key={k}>
          <td><Link href={link}><b>{keyLabel(key, path, k, lc)}</b></Link></td>
          {C.length ? C.map((c) => <td key={c}>{c === 'price' && typeof o[c] === 'number' ? money(o[c] as number) : o[c] == null ? '' : String(o[c]).slice(0, 80)}</td>)
            : <td className="ad-mute">{Array.isArray(v) ? v.length + ' mục' : titleOf(v, 0)}</td>}
          <td className="act"><Link className="ad-ib" href={link} aria-label="Sửa"><Icon name="edit" /></Link>{del(k)}</td>
        </tr>);
      })}</tbody>
    </table></div>{addK}</div>
  );
}

/** Biểu mẫu cho một đối tượng hoặc bộ giá trị */
export function ObjectForm({ k: key, path, v }: { k: ContentKey; path: Path; v: JsonObject | Json[] }) {
  const lc = useLabelCtx();
  const tuple = Array.isArray(v), lab = tuple ? tupleLabels(key, path) : null;
  type E = [string | number, Json, string];
  const entries: E[] = tuple ? (v as Json[]).map((x, i) => [i, x, (lab && lab[i]) || 'Mục ' + (i + 1)])
    : Object.keys(v).map((k) => [k, (v as JsonObject)[k], fieldLabel(key, path, k, lc)]);
  const optE = entries.find((e) => Array.isArray(e[1]) && e[1].every((x) => typeof x === 'string') && (e[0] === 'opts' || e[2] === 'Phương án'));
  const ansE = optE && entries.find((e) => typeof e[1] === 'number' && (e[0] === 'a' || e[2] === 'Đáp án đúng'));
  const simple: E[] = [], complex: (E | ['__ans', E])[] = [];
  entries.forEach((e) => { if (e === ansE) return; if (e === optE) complex.unshift(['__ans', e]); else if (isScalar(e[1])) simple.push(e); else complex.push(e); });
  return (<>
    {simple.length > 0 && <section className="ad-card"><div className="ad-grid">{simple.map(([k, x, l]) => <Field key={k} k={key} path={path.concat(k)} name={k} v={x as Scalar} label={l} />)}</div></section>}
    {complex.map((e) => {
      if (e[0] === '__ans') {
        const [k, x] = e[1] as E;
        return <section className="ad-card" key="__ans">{ansE ? <Answers k={key} path={path.concat(k)} opts={x as Scalar[]} aPath={path.concat(ansE[0])} a={ansE[1] as number} /> : <ScalarList k={key} path={path.concat(k)} arr={x as Scalar[]} label="" />}</section>;
      }
      const [k, x, l] = e as E, p2 = path.concat(k);
      if (Array.isArray(x) && (!x.length || x.every(isScalar))) return <section className="ad-card" key={k}><h3>{l}</h3><ScalarList k={key} path={p2} arr={x as Scalar[]} label={l} /></section>;
      if (Array.isArray(x)) return <section className="ad-card" key={k}><h3>{l}</h3><DataTable k={key} path={p2} arr={x} /></section>;
      if (isMap(key, p2)) return <section className="ad-card" key={k}><h3>{l}</h3><MapView k={key} path={p2} obj={x as JsonObject} /></section>;
      const xo = x as JsonObject;
      if (Object.values(xo).every(isScalar)) return <section className="ad-card" key={k}><h3>{l}</h3><div className="ad-grid">{Object.keys(xo).map((kk) => <Field key={kk} k={key} path={p2.concat(kk)} name={kk} v={xo[kk] as Scalar} label={fieldLabel(key, p2, kk, lc)} />)}</div></section>;
      return <Link className="ad-card ad-link" href={editHref(key, p2)} key={k}><div><h3>{l}</h3><p className="ad-mute">{summary(xo)}</p></div><Icon name="chev" /></Link>;
    })}
  </>);
}

/** Một nút dữ liệu bất kỳ: chọn cách hiển thị theo kiểu dữ liệu */
export function NodeView({ k: key, path }: { k: ContentKey; path: Path }) {
  const store = useContent();
  const lc = useLabelCtx();
  const v = store.get(key, path);
  if (v === undefined) return <section className="ad-card"><p>Không tìm thấy mục này. Có thể nó vừa bị xóa.</p><Link className="ad-btn ghost" href={editHref(key, [])}>Về danh sách</Link></section>;
  if (isScalar(v)) {
    const last = path.length ? path[path.length - 1] : key;
    const label = path.length ? fieldLabel(key, path.slice(0, -1), last, lc) : KEY_NAME[key] || key;
    return <section className="ad-card"><div className="ad-grid one"><Field k={key} path={path} name={last} v={v} label={label} /></div>{KEY_HELP[key] && <p className="ad-help">{KEY_HELP[key]}</p>}</section>;
  }
  if (Array.isArray(v) && (!v.length || v.every(isScalar))) return <section className="ad-card"><ScalarList k={key} path={path} arr={v as Scalar[]} label="" /></section>;
  if (Array.isArray(v) && !(path.length && typeof path[path.length - 1] === 'number' && tupleLabels(key, path))) return <section className="ad-card flush"><DataTable k={key} path={path} arr={v} /></section>;
  if (isMap(key, path)) return <section className="ad-card flush"><MapView k={key} path={path} obj={v as JsonObject} /></section>;
  return <ObjectForm k={key} path={path} v={v as JsonObject} />;
}
