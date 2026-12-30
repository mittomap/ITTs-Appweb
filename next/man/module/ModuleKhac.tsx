import { A, chu, type MaModule } from '../nen/app';
import { Icon, kieu, MoDau } from '../nen/chung';
import { dangKy, useDuLieu } from '../nen/man';

/* Trang Module khác: mỗi module một thẻ. Mọi module mở hết bài, không khóa, không bán riêng (anh 30/12/2026) */
function The({ id, hinh, nhan }: { id: MaModule; hinh: string; nhan: string }) {
  const M = A.MODULES[id];
  return (
    <article className="card mod-card flex flex-col overflow-hidden p-0" data-mod={id} style={kieu({ '--mc': M.color, '--mt': M.tint })}>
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
          <span className="text-14 font-semibold text-ink2">{A.modSo(M)}</span>
          <a className="btn b-r" href={M.href}>
            {chu('modGo', 'Vào học')}
          </a>
        </div>
      </div>
    </article>
  );
}

/* Hình và dòng chữ nhỏ trên thẻ; thứ tự thẻ theo A.modDs() */
const HINH: Record<string, [string, string]> = {
  vocab: ['cards', 'Hình · nghĩa · câu ví dụ'],
  dict: ['headphones', 'Nghe · gõ · so đáp án'],
  type: ['keyboard', '60 từ/phút'],
  shadow: ['mic', 'Nghe · nói theo · nghe lại'],
  phrase: ['quote', 'I look forward to…'],
  pic: ['image', 'apple · dog · bicycle'],
};

function ModuleKhac() {
  useDuLieu();
  return (
    <>
      <MoDau mood="hi" tren="Module khác" ten={A.uiTx('modPageT')} phu={chu('modPageSub', 'Bạn chọn một module rồi vào học luôn.')} />
      <div className="mod-grid grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4">
        {A.modDs().map((M) => {
          const [hinh, nhan] = HINH[M.id] || ['grid', ''];
          return <The key={M.id} id={M.id} hinh={hinh} nhan={nhan} />;
        })}
      </div>
    </>
  );
}
dangKy('more', () => ({ title: 'Module khác', edit: () => '#/module', than: <ModuleKhac /> }));
