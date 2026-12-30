import type { ReactNode } from 'react';
import { A, chu, chuMua, type MaModule } from '../nen/app';
import { IcMua, Icon, kieu, linkKhoa, MoDau } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, useDuLieu } from '../nen/man';

/* Trang Module khác: mỗi module một thẻ. Khách dùng thử như tài khoản chưa mua, số bài thử ở A.MODULES[].trial */
function The({ id, so, hinh, nhan, thu }: { id: MaModule; so: number; hinh: string; nhan: string; thu: number }) {
  const M = A.MODULES[id],
    dv = M.unit || 'bài',
    co = A.modOwned(id),
    con = A.appActive(),
    tung = A.account().items.length > 0;
  let dong: ReactNode;
  const tam = !!M.tam;
  if (tam) dong = null;
  else if (!co)
    dong = (
      <>
        {`${so} ${dv} · ${thu} ${dv} miễn phí, ${so - thu} ${dv} đang khóa `}
        <Icon ve="lock" s={13} />
      </>
    );
  else
    dong =
      `${so} ${dv} · ` + (con ? 'đã mở toàn bộ' : tung ? 'các khóa đã hết hạn, gia hạn 1 khóa để mở lại' : A.uiTx('limModNo').replace(/^D/, 'd'));
  return (
    <article className={'card mod-card flex flex-col overflow-hidden p-0' + (tam ? ' mod-tam [&_h3]:text-mute' : '')} data-mod={id} style={kieu({ '--mc': M.color, '--mt': M.tint })}>
      <div className="mod-art [&_span]:text-44 [&_span]:font-extrabold [&_span]:leading-none [&_span]:grid [&_span]:place-items-center">
        <span>
          <Icon ve={tam ? 'lock' : hinh} s={48} />
        </span>
        {tam ? null : <small>{nhan}</small>}
      </div>
      <div className="mod-body flex flex-col gap-2.5 px-5 py-4.5 flex-1 [&_h3]:text-20 [&_p]:m-0 [&_p]:text-14">
        <div className="row" style={{ justifyContent: 'flex-start', gap: 8 }}>
          <h3>{M.name}</h3>
          {tam ? (
            <span className="tag t-gray">
              <Icon ve="lock" s={12} />
              {' ' + chu('modTam', 'Tạm khóa')}
            </span>
          ) : !co ? (
            <span className="tag bg-ambT text-[#8A4B00]">{`Dùng thử ${thu} ${dv}`}</span>
          ) : con ? (
            <span className="tag t-grn">Đã sở hữu</span>
          ) : (
            <span className="tag t-amb">
              <Icon ve="lock" s={12} />
              {' Tạm khóa'}
            </span>
          )}
        </div>
        <p className="muted">{M.desc}</p>
        {dong ? <p className="flex items-center gap-1.5 font-semibold text-ink2">{dong}</p> : null}
        <div className="flex items-center justify-between gap-3 flex-wrap mt-auto pt-3 [border-top:1px_dashed_var(--line2)]">
          <div className="mod-price [&_b]:text-22 [&_b]:text-redI [&_small]:text-mute [&_small]:ml-1 [&_small]:font-semibold">
            {tam ? (
              <small>{co ? chu('modTamCo', 'Bạn đã mua. Module đang cập nhật nội dung, mở lại là bạn học tiếp, không phải mua lại.') : chu('modTamNote', 'Module đang tạm khóa để cập nhật nội dung')}</small>
            ) : co ? (
              <small>{con ? chu('modOwned', 'Đã mua') : chu('modPaused', 'Tạm khóa: chưa có khóa học còn hạn')}</small>
            ) : (
              <>
                <b>{A.money(M.price)}</b>
                <small>{A.modCanBuy() ? '/ module' : chu('modPriceWith', '/ module, mua kèm khóa')}</small>
              </>
            )}
          </div>
          {tam ? null : (
          <div className="row" style={{ gap: 8 }}>
            <a className="btn b-r" href={M.href}>
              {co ? 'Vào học' : 'Dùng thử'}
            </a>
            {!co ? (
              <button className={A.muaOn() ? 'btn b-o' : 'btn b-o flex-1 px-3'} data-buymod={id}>
                <IcMua s={16} />
                {' ' + chuMua('Mua')}
              </button>
            ) : con ? null : tung ? (
              <button className="btn b-r" data-renew="">
                Gia hạn khóa học
              </button>
            ) : (
              <a className="btn b-o" href={linkKhoa()}>
                {A.uiTx('heroPickBtn')}
              </a>
            )}
          </div>
          )}
        </div>
      </div>
    </article>
  );
}

function ModuleKhac() {
  useDuLieu();
  const chep = A.copyTexts(),
    M = A.MODULES,
    ids = A.modBan().map((x) => x.id),
    chepThu = ['short', 'para', 'essay'].reduce((n, l) => n + Math.min(M.type.trial, chep.filter((x) => x.lv === l).length), 0);
  const the: [MaModule, number, string, string, number][] = [
    ['vocab', A.khoSo('VTOPICS'), 'cards', `${A.khoSo('VTOPICS')} topic · sổ tay riêng`, M.vocab.trial],
    ['dict', A.khoSo('CHEP'), 'headphones', 'Nghe · gõ · so đáp án', M.dict.trial],
    ['type', chep.length, 'keyboard', '60 từ/phút', chepThu],
    ['pic', A.PIC_SETS.length, 'image', 'apple · dog · bicycle', M.pic.trial],
    ['shadow', A.SHADOW.length, 'mic', 'Nghe · nói theo · nghe lại', M.shadow.trial],
    ['phrase', A.PHRASES.length, 'quote', 'I look forward to…', M.phrase.trial],
  ];
  const phu = A.modHetAll() ? (
    A.uiTx('modAll', { n: ids.length })
  ) : (
    <>
      {chu(
        'modPageSub',
        'Các module này giúp bạn luyện thêm ngoài khóa chính. Vài bài đầu dùng thử miễn phí. Mỗi module giá {gia}, học được toàn bộ bài khi bạn có khóa học còn hạn.',
      ).replace('{gia}', A.money(A.MODULE_PRICE))}
      {ids.filter((id) => !A.modOwned(id)).length > 1 ? (
        <>
          {' '}
          <b>{`Từ 2 module giảm ${Math.round((A.MODULE_OFF || 0.1) * 100)}%.`}</b>
        </>
      ) : null}
    </>
  );
  return (
    <>
      <MoDau mood="hi" tren="Module khác" ten={A.uiTx('modPageT')} phu={phu} />
      <Html h={A.expiryNote()} />
      <div className="mod-grid grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4">
        {the
          .sort((x, y) => Number(!!M[x[0]].tam) - Number(!!M[y[0]].tam)) /* module đang mở đứng trước */
          .map(([id, so, hinh, nhan, thu]) => (
            <The key={id} id={id} so={so} hinh={hinh} nhan={nhan} thu={thu} />
          ))}
      </div>
      <Html h={A.modRuleBox()} />
    </>
  );
}
dangKy('more', () => ({ title: 'Module khác', edit: () => '#/module', than: <ModuleKhac /> }));
