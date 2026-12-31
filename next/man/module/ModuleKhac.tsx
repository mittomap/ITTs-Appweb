import { A, chu, type MaModule } from '../nen/app';
import { Icon, kieu } from '../nen/chung';
import { dangKy, useDuLieu } from '../nen/man';

/* Trang Module khác: mỗi module một thẻ. Học viên thật mở hết bài (anh 30/12/2026); trong bản học thử, module chưa chọn hiện như chưa mua (A.modCo, anh 31/12/2026) */
function The({ id, hinh, nhan, dau }: { id: MaModule; hinh: string; nhan: string; dau?: boolean }) {
  const M = A.MODULES[id],
    co = A.modCo(id);
  return (
    <article
      className="card mod-card flex flex-col overflow-hidden p-0"
      data-mod={id}
      data-tour-at={dau ? 'mod-mua' : undefined}
      style={kieu({ '--mc': M.color, '--mt': M.tint })}
    >
      <div className="mod-art [&_span]:text-44 [&_span]:font-extrabold [&_span]:leading-none [&_span]:grid [&_span]:place-items-center">
        <span>
          <Icon ve={hinh} s={48} />
        </span>
        <small>{nhan}</small>
      </div>
      <div className="mod-body flex flex-col gap-2.5 px-5 py-4.5 flex-1 [&_h3]:text-20 [&_p]:m-0 [&_p]:text-14">
        <h3>{M.name}</h3>
        <p className="muted">{M.desc}</p>
        <div className="flex items-center justify-between gap-3 flex-wrap mt-auto pt-3 [border-top:1px_dashed_var(--line2)]">
          {co ? <span className="text-14 font-semibold text-ink2">{A.modSo(M)}</span> : <span className="tag t-gray">{A.uiTx('modThem', {})}</span>}
          <a className={'btn ' + (co ? 'b-r' : 'b-o')} href={M.href}>
            {co ? chu('modGo', 'Vào học') : A.uiTx('modThemXem', {})}
          </a>
        </div>
      </div>
    </article>
  );
}

/* Dòng chữ nhỏ dưới hình trên thẻ; thứ tự thẻ theo A.modDs(), hình theo A.modHinh */
const NHAN: Record<string, string> = {
  vocab: 'Hình · nghĩa · câu ví dụ',
  dict: 'Nghe · gõ · so đáp án',
  type: '60 từ/phút',
  shadow: 'Nghe · nói theo · nghe lại',
  phrase: 'I look forward to…',
  pic: 'apple · dog · bicycle',
};

function ModuleKhac() {
  useDuLieu();
  const DS = A.modDs(),
    d = DS.find((M) => !A.modCo(M.id)) || DS[0]; /* tour học thử chỉ vào thẻ này */
  return (
    <div className="mod-grid grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4">
      {DS.map((M) => (
        <The dau={M === d} key={M.id} id={M.id} hinh={A.modHinh(M.id)} nhan={NHAN[M.id] || ''} />
      ))}
    </div>
  );
}
dangKy('more', () => ({ title: 'Module khác', edit: () => '#/module', than: <ModuleKhac /> }));
