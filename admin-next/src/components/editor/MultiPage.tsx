'use client';
/* Trang gộp nhiều khóa dữ liệu (vd. Thông tin kỳ thi, Mentor, Chữ trên giao diện) */
import Link from 'next/link';
import type { ContentKey } from '@/lib/content/keys';
import type { Json, JsonObject, Scalar } from '@/lib/content/types';
import { isObj, isScalar } from '@/lib/content/types';
import { KEY_HELP, KEY_NAME } from '@/lib/schema/labels';
import type { Section } from '@/lib/schema/sections';
import { fieldLabel, isMap } from '@/lib/schema/paths';
import { editHref } from '@/lib/schema/routes';
import { Icon } from '@/components/ui/icons';
import { useContent } from '@/state/ContentProvider';
import { DataTable, Field, MapView, ScalarList, useLabelCtx } from './parts';

export function MultiPage({ sec }: { sec: Section }) {
  const store = useContent();
  const lc = useLabelCtx();
  return (<>
    <nav className="ad-crumb" aria-label="Đường dẫn"><span>{sec.g}</span><Icon name="chev" /><span aria-current="page">{sec.name}</span></nav>
    <div className="ad-ph"><div><h1>{sec.name}</h1><p className="ad-mute">{sec.desc || ''}</p></div></div>
    {(sec.keys || []).map((kk) => {
      const k = kk as ContentKey, v = store.W[k] as Json;
      if (v === undefined) return null;
      const sc = isScalar(v), flat = !sc && isObj(v) && !isMap(k, []) && Object.values(v).every(isScalar);
      return (
        <section key={k} className={'ad-card' + (sc || flat ? '' : ' flush')}>
          <div className="ad-ch"><h2>{KEY_NAME[k] || k}</h2>{store.draftKeys().includes(k) && <span className="ad-tag amb">Bản nháp</span>}{!(sc || flat) && <Link className="ad-btn ghost sm" href={editHref(k, [])}>Mở riêng <Icon name="chev" /></Link>}</div>
          {KEY_HELP[k] && <p className="ad-help">{KEY_HELP[k]}</p>}
          {sc ? <div className="ad-grid one"><Field k={k} path={[]} name={k} v={v as Scalar} label="" /></div>
            : Array.isArray(v) && v.every(isScalar) ? <ScalarList k={k} path={[]} arr={v as Scalar[]} label="" />
            : Array.isArray(v) ? <DataTable k={k} path={[]} arr={v} />
            : isMap(k, []) ? <MapView k={k} path={[]} obj={v as JsonObject} />
            : <div className="ad-grid">{Object.keys(v as JsonObject).map((f) => { const x = (v as JsonObject)[f]; return isScalar(x) ? <Field key={f} k={k} path={[f]} name={f} v={x} label={fieldLabel(k, [], f, lc)} /> : null; })}</div>}
        </section>
      );
    })}
  </>);
}
