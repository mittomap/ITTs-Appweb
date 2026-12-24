import type { ReactNode } from 'react';
import { A, chu, type MaModule } from '../nen/app';
import { Icon, kieu, linkKhoa, MoDau } from '../nen/chung';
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
  if (!co)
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
    <article className="card mod-card" style={kieu({ '--mc': M.color, '--mt': M.tint })}>
      <div className="mod-art">
        <span>
          <Icon ve={hinh} s={48} />
        </span>
        <small>{nhan}</small>
      </div>
      <div className="mod-body">
        <div className="row" style={{ justifyContent: 'flex-start', gap: 8 }}>
          <h3>{M.name}</h3>
          {!co ? (
            <span className="tag mod-try">{`Dùng thử ${thu} ${dv}`}</span>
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
        <p className="mod-n">{dong}</p>
        <div className="mod-foot">
          <div className="mod-price">
            {co ? (
              <small>{con ? chu('modOwned', 'Đã mua') : chu('modPaused', 'Tạm khóa: chưa có khóa học còn hạn')}</small>
            ) : (
              <>
                <b>{A.money(M.price)}</b>
                <small>{A.modCanBuy() ? '/ module' : chu('modPriceWith', '/ module, mua kèm khóa')}</small>
              </>
            )}
          </div>
          <div className="row" style={{ gap: 8 }}>
            <a className="btn b-r" href={M.href}>
              {co ? 'Vào học' : 'Dùng thử'}
            </a>
            {!co ? (
              <button className="btn b-o" data-buymod={id}>
                <Icon ve="cart" s={16} />
                {' Mua'}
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
        </div>
      </div>
    </article>
  );
}

function ModuleKhac() {
  useDuLieu();
  const chep = A.copyTexts(),
    M = A.MODULES,
    ids = Object.keys(M) as MaModule[],
    chepThu = ['short', 'para', 'essay'].reduce((n, l) => n + Math.min(M.type.trial, chep.filter((x) => x.lv === l).length), 0);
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
      <div className="mod-grid">
        <The id="vocab" so={A.VTOPICS.length} hinh="cards" nhan={`${A.VTOPICS.length} topic · sổ tay riêng`} thu={M.vocab.trial} />
        <The id="type" so={chep.length} hinh="keyboard" nhan="60 từ/phút" thu={chepThu} />
        <The id="dict" so={chep.length} hinh="headphones" nhan="Nghe · gõ · so đáp án" thu={chepThu} />
        <The id="pic" so={A.PIC_SETS.length} hinh="image" nhan="apple · dog · bicycle" thu={M.pic.trial} />
        <The id="shadow" so={A.SHADOW.length} hinh="mic" nhan="Nghe · nói theo · nghe lại" thu={M.shadow.trial} />
        <The id="phrase" so={A.PHRASES.length} hinh="quote" nhan="I look forward to…" thu={M.phrase.trial} />
      </div>
      <Html h={A.modRuleBox()} />
    </>
  );
}
dangKy('more', () => ({ title: 'Module khác', edit: () => '#/module', than: <ModuleKhac /> }));
