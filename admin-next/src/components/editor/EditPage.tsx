'use client';
/* Trang sửa một khóa dữ liệu (hoặc một mục bên trong): đường dẫn, tiêu đề, trạng thái, nút trước/sau, rồi trình sửa chung. */
import Link from 'next/link';
import type { ContentKey } from '@/lib/content/keys';
import type { Json, Path } from '@/lib/content/types';
import { isScalar } from '@/lib/content/types';
import { KEY_HELP, KEY_NAME } from '@/lib/schema/labels';
import { secOfKey } from '@/lib/schema/sections';
import { crumbLabel, getIn } from '@/lib/schema/paths';
import { editHref, secHref } from '@/lib/schema/routes';
import { Icon } from '@/components/ui/icons';
import { useFeedback } from '@/components/ui/feedback';
import { useContent } from '@/state/ContentProvider';
import { NodeView, useLabelCtx, useListActions } from './parts';

export function Crumbs({ k: key, path }: { k: ContentKey; path: Path }) {
  const store = useContent();
  const lc = useLabelCtx();
  const sec = secOfKey(key);
  const items: [string, string | null][] = [[sec ? sec.g : '', null], [sec && sec.keys ? sec.name : KEY_NAME[key] || key, sec && sec.keys ? secHref(sec.id) : editHref(key, [])]];
  if (sec && sec.keys) items.push([KEY_NAME[key] || key, editHref(key, [])]);
  path.forEach((_, i) => items.push([crumbLabel(key, store.W[key] as Json, path, i, lc), editHref(key, path.slice(0, i + 1))]));
  return (
    <nav className="ad-crumb" aria-label="Đường dẫn">
      {items.map((x, i) => (
        <span key={i} style={{ display: 'contents' }}>
          {i > 0 && <Icon name="chev" />}
          {i === items.length - 1 || !x[1] ? <span aria-current={i === items.length - 1 ? 'page' : undefined}>{x[0]}</span> : <Link href={x[1]}>{x[0]}</Link>}
        </span>
      ))}
    </nav>
  );
}

const STUDIO: Partial<Record<ContentKey, string>> = { VSTEP_SESSIONS: '/soan/khoa-hoc', SYLLABUS: '/soan/khoa-hoc', COURSE_SESSIONS: '/soan/khoa-hoc', PRACTICE: '/soan/luyen-tap', MOCKS: '/soan/thi-thu' };

export function EditPage({ k: key, path }: { k: ContentKey; path: Path }) {
  const store = useContent();
  const lc = useLabelCtx();
  const { confirm } = useFeedback();
  const sec = secOfKey(key), root = store.W[key] as Json, v = getIn(root, path);
  const last = path[path.length - 1], parPath = path.slice(0, -1), par = path.length ? getIn(root, parPath) : null;
  const isItem = typeof last === 'number' && Array.isArray(par);
  const acts = useListActions(key, parPath);
  const title = path.length ? crumbLabel(key, root, path, path.length - 1, lc) : KEY_NAME[key] || key;
  const st = store.draftKeys().includes(key) ? <span className="ad-tag amb">Bản nháp</span> : store.isPublished(key) ? <span className="ad-tag grn">Đã xuất bản</span> : <span className="ad-tag">Nội dung gốc</span>;
  const canReset = !path.length && v !== undefined && !isScalar(v) && (store.draftKeys().includes(key) || store.isPublished(key) || store.dirtyKeys().includes(key));
  const reset = async () => {
    if (await confirm({ title: 'Đưa về nội dung gốc?', text: <p>{KEY_NAME[key] || key} sẽ quay về nội dung gốc trong code. Bạn vẫn cần bấm Lưu thay đổi.</p>, ok: 'Đưa về gốc' })) await store.resetToDefault(key);
  };
  const stu = STUDIO[key];
  return (<>
    <Crumbs k={key} path={path} />
    {stu && <Link className="ad-card ad-link st-promo" href={stu}><div><h3><Icon name="edit" /> Mở trình soạn trực quan</h3><p className="ad-mute">Soạn theo đúng tầng, thêm bằng nút +, kéo thả đổi thứ tự, xem trước như học viên ngay bên cạnh.</p></div><Icon name="chev" /></Link>}
    <div className="ad-ph">
      <div>
        <h1>{title} {!path.length && st}</h1>
        {!path.length && sec && !sec.keys && sec.desc && <p className="ad-mute">{sec.desc}</p>}
        {!path.length && KEY_HELP[key] && <p className="ad-mute">{KEY_HELP[key]}</p>}
      </div>
      {isItem && (
        <div className="ad-sib">
          {(last as number) > 0 && <Link className="ad-btn ghost sm" href={editHref(key, parPath.concat((last as number) - 1))}>‹ Trước</Link>}
          <span className="ad-mute">{(last as number) + 1}/{(par as Json[]).length}</span>
          {(last as number) < (par as Json[]).length - 1 && <Link className="ad-btn ghost sm" href={editHref(key, parPath.concat((last as number) + 1))}>Sau ›</Link>}
        </div>
      )}
      {isItem && <div className="ad-acts2"><button className="ad-btn ghost sm" onClick={() => acts.dup(last as number, true)}><Icon name="copy" /> Nhân bản</button><button className="ad-btn ghost sm danger" onClick={() => acts.del(last as number, true)}><Icon name="trash" /> Xóa</button></div>}
      {canReset && <div className="ad-acts2"><button className="ad-btn ghost sm" onClick={reset}><Icon name="undo" /> Về nội dung gốc</button></div>}
    </div>
    <div><NodeView k={key} path={path} /></div>
  </>);
}
