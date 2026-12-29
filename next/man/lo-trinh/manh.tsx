import { A, type Viec } from '../nen/app';
import { Be, CauBe, Icon, TenBe } from '../nen/chung';
import { useDuLieu, veLai } from '../nen/man';

/* Mảnh của Lộ trình dùng ở nhiều màn: việc hôm nay, Nhà tiên tri, hỏi kết quả sau ngày thi (Trang chủ, Lộ trình, Tiến độ). Phần tính: A.loTrinh ở src/js/views/plan.js */
const L = A.loTrinh;
const oLoTrinh = () => /lo-trinh/.test(A.loc.hash);

export function HangViec({ T }: { T: Viec[] }) {
  return (
    <ul className="pl-list [list-style:none] mx-0 mt-3 mb-0 p-0 flex flex-col gap-2">
      {T.map((t) => {
        const ok = L.xong(t);
        return (
          <li key={t.key} className={'pl-t' + (ok ? ' ok' : '')}>
            <span className="pl-ic w-8 h-8 rounded-10 grid place-items-center bg-card text-mute flex-none border border-line">
              <Icon ve={ok ? 'check' : A.icon[t.ic] ? t.ic : 'book'} s={16} />
            </span>
            <span className="pl-tt flex-1 flex flex-col gap-0.5 max-640:flex-[1_1_160px] [&_b]:text-15 [&_b]:font-semibold [&_small]:text-[12.5px] [&_small]:text-mute">
              <b>{t.title}</b>
              <small>{L.gio(t.mins) + (t.note ? ' · ' + t.note : '')}</small>
            </span>
            {t.manual ? (
              <button
                className="btn btn-sm b-o pl-tick"
                data-ptick={t.key}
                aria-pressed={ok}
                onClick={(e) => {
                  L.danhDau(t.key);
                  veLai(e.currentTarget);
                }}
              >
                {ok ? 'Đã xong' : 'Đánh dấu xong'}
              </button>
            ) : null}
            {ok ? null : (
              <a className="btn btn-sm b-r" href={t.href}>
                Làm
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
/* Bỏ lỡ việc hôm trước, hoặc nghỉ từ ba ngày trở lên: nói đúng số ngày đã nghỉ */
export function LoViec() {
  const x = L.lo();
  return x ? (
    <p className="pl-miss flex gap-2 items-start mt-2.5 text-15 leading-[1.5] text-ink2 [&>svg]:w-4.25 [&>svg]:h-4.25 [&>svg]:text-amb">
      <Icon ve="bulb" s={14} />
      {' ' + (x.nghi >= 3 ? A.uiTx('plGap', { n: x.nghi }) : `Hôm trước còn ${x.viec} việc chưa xong, app đã dời sang các ngày tới.`)}
    </p>
  ) : null;
}

const MOOD = ['sad', 'think', 'ok', 'win'];
export function NhaTienTri() {
  useDuLieu();
  const o = L.tienTri();
  if (!o) return null;
  /* Chưa đủ dữ liệu: một dòng nói còn thiếu gì, không bày vòng "?" trống. Lộ trình chưa kịp ngày thi: nói đúng việc cần làm, không đưa số % */
  if (o.wait || o.tre)
    return (
      <div className="po-wait col-span-full flex items-center gap-3 [border-top:1px_solid_var(--line)] pt-3.5 max-640:flex-wrap [&_p]:flex-1 [&_p]:m-0 [&_p]:text-15" data-tour-at="odds">
        <Be mood="think" s={44} />
        <p>{o.wait ? A.uiTx('oddsNeed', { n: o.wait, dich: o.tg }) : A.uiTx('oddsLate', { n: o.tre })}</p>
        {o.wait ? (
          <a className="btn btn-sm b-o" href="#/luyen-tap">
            {A.uiTx('hzPrac')}
          </a>
        ) : oLoTrinh() ? null : (
          <a className="btn btn-sm b-o" href="#/lo-trinh">
            {A.uiTx('oddsLateGo')}
          </a>
        )}
      </div>
    );
  return (
    <div className="pl-odds col-span-full grid grid-cols-[104px_minmax(0,1fr)] gap-5.5 [align-items:start] [border-top:1px_solid_var(--line)] pt-4.5 max-640:grid-cols-[1fr] max-640:gap-3" data-tour-at="odds">
      <div className={`pl-count flex flex-col items-center justify-center w-26 h-26 rounded-[50%] bg-acT text-acI no-underline text-center flex-none pl-pct lv${o.lv}`} role="img" aria-label={`Khả năng đạt ${o.tg} khoảng ${o.pct}%`}>
        <b>{o.pct + '%'}</b>
        <small>
          {'khả năng '}
          <br />
          {'đạt ' + o.tg}
        </small>
      </div>
      <div className="po-body flex flex-col gap-1.5 items-start min-w-0">
        <div className="eyebrow">
          {'Nhà tiên tri '}
          <TenBe />
        </div>
        <div className="bd-say">
          <Be mood={MOOD[o.lv]} s={40} />
          <p>
            <CauBe kieu={'odds' + o.lv} hat={Math.floor(Date.now() / 864e5)} n={o.pct} />
          </p>
        </div>
        <p className="muted text-13">{(o.soBo ? A.uiTx('oddsSoBo') + ' ' : '') + A.uiTx('oddsEst')}</p>
        <details className="text-14 w-full [&_summary]:cursor-pointer [&_summary]:text-mute [&_summary]:font-semibold">
          <summary>Dựa vào gì?</summary>
          <ul className="po-f [list-style:none] mx-0 mt-2.5 mb-0 p-0 flex flex-col gap-2.5 max-w-[560px]">
            {o.F.map((f) => (
              <li key={f.k}>
                <div className="flex justify-between gap-2.5 flex-wrap mb-1 [&_span]:text-mute [&_span]:text-13">
                  <b>{f.name}</b>
                  <span>{`Đạt ${Math.round(f.v * 100)}% · tính ${f.share}% tổng`}</span>
                </div>
                <div className="bar">
                  <i style={{ width: Math.round(f.v * 100) + '%' }} />
                </div>
                <small>{f.note}</small>
              </li>
            ))}
          </ul>
          <p className="muted text-13 mx-0 mt-2.5 mb-0">{A.uiTx('oddsRe')}</p>
        </details>
      </div>
    </div>
  );
}

/* Qua ngày thi: hỏi kết quả, trả lời xong thì chỉ đúng việc tiếp theo. Lưu ở profile.examRes = { d: ngày thi, r: 'ok' | 'no' } */
export function HoiKetQuaThi() {
  useDuLieu();
  const p = A.store.get().profile,
    r = p.examRes && p.examRes.d === p.examDate ? p.examRes.r : '';
  const tra = (v: 'ok' | 'no', nut: Element) => {
    p.examRes = { d: p.examDate, r: v };
    A.store.save();
    veLai(nut);
  };
  return (
    <section className="card pad pl-cta flex items-center gap-4.5 flex-wrap [&>div]:flex-[1_1_280px] pl-ask" data-tour-at="today">
      <Be mood={r === 'ok' ? 'win' : r ? 'hi' : 'think'} s={64} />
      <div>
        <h3>{A.uiTx(r === 'ok' ? 'exOkT' : r ? 'exNoT' : 'exAskT')}</h3>
        <p className="muted">{A.uiTx(r === 'ok' ? 'exOkS' : r ? 'exNoS' : 'exAskS')}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {r === 'ok' ? (
          <a className="btn b-r" href={A.url.goal ? A.url.goal(A.targetField().exam) : '#/khoa-hoc'}>
            {A.uiTx('heroPickBtn')}
          </a>
        ) : r ? null : (
          <>
            <button type="button" className="btn b-r" data-exres="ok" onClick={(e) => tra('ok', e.currentTarget)}>
              {A.uiTx('exOk')}
            </button>
            <button type="button" className="btn b-o" data-exres="no" onClick={(e) => tra('no', e.currentTarget)}>
              {A.uiTx('exNo')}
            </button>
          </>
        )}
        {oLoTrinh() ? null : (
          <a className={'btn ' + (r === 'no' ? 'b-r' : r ? 'b-o' : 'b-link')} href={A.hien('lotrinh') ? '#/lo-trinh' : '#/ho-so/thong-tin'}>
            {A.uiTx('plFixDate')}
          </a>
        )}
      </div>
    </section>
  );
}

/* Thẻ Lộ trình ở Trang chủ */
export function TheLoTrinh() {
  useDuLieu();
  const days = A.examDays();
  /* chưa có khóa còn hạn thì không có bài nào để chia việc (loai-hv.js) */
  if (!A.hien('lotrinh') && !(days != null && days < 0 && A.loaiHV() === 'het')) return null;
  if (days != null && days < 0) return <HoiKetQuaThi />;
  if (days === 0)
    return (
      <section className="card pad pl-cta flex items-center gap-4.5 flex-wrap [&>div]:flex-[1_1_280px]" data-tour-at="today">
        <Be mood="happy" s={64} />
        <div>
          <div className="eyebrow">Hôm nay thi</div>
          <h3>Chúc bạn thi thật tốt!</h3>
          <p className="muted">
            Bạn nhớ ăn sáng, mang giấy tờ tùy thân và đến sớm 30 phút nhé. Bạn đã chuẩn bị rồi, tự tin lên!
          </p>
        </div>
      </section>
    );
  if (days == null) {
    const han = L.hanTuVan();
    return (
      <section className="card pad pl-cta flex items-center gap-4.5 flex-wrap [&>div]:flex-[1_1_280px]" data-tour-at="today">
        <Be mood="hi" s={64} />
        <div>
          {han ? null : <div className="eyebrow">Lộ trình đến ngày thi</div>}
          <h3>{han ? A.uiTx('plAskT', { ngay: L.dayDu(L.parse(han)) }) : 'Đặt ngày thi để có lộ trình học riêng'}</h3>
          <p className="muted">
            {han
              ? A.uiTx('plAskS')
              : 'App chia sẵn việc cần làm mỗi ngày cho đến hôm thi, gồm bài học, đề luyện cho kỹ năng còn yếu và thi thử. Nếu bạn lỡ một hôm, việc hôm đó được dời sang hôm sau.'}
          </p>
        </div>
        <a className="btn b-r" href="#/lo-trinh">
          {(han ? A.uiTx('plAskBtn') : 'Lập lộ trình') + ' '}
          <Icon ve="next" s={16} />
        </a>
      </section>
    );
  }
  const T = L.viec(),
    n = T.filter(L.xong).length,
    ky = L.tenThi(),
    tre = L.chuaKip();
  return (
    <section className="card pad pl-home grid grid-cols-[auto_minmax(0,1fr)] gap-5.5 [align-items:start] max-640:grid-cols-[1fr]" data-tour-at="today">
      <a className="pl-count flex flex-col items-center justify-center w-26 h-26 rounded-[50%] bg-acT text-acI no-underline text-center flex-none" href="#/lo-trinh" aria-label={`${days} ngày đến ngày thi${ky}, xem lộ trình`}>
        <b>{days}</b>
        <small>
          {'ngày đến '}
          <br />
          {ky ? 'thi' + ky : 'ngày thi'}
        </small>
      </a>
      <div className="pl-today [&_h3]:text-18 [&_h3]:mt-0.5">
        <div className="row">
          <div>
            <div className="eyebrow">{'Hôm nay · ' + L.ngan(L.parse(A.today()))}</div>
            <h3>{n === T.length ? 'Xong hết việc hôm nay rồi!' : `Việc hôm nay (${n}/${T.length})`}</h3>
          </div>
          <a className="btn b-link" href="#/lo-trinh">
            Xem cả lộ trình ›
          </a>
        </div>
        {tre ? (
          <p className="pl-miss flex gap-2 items-start mt-2.5 text-15 leading-[1.5] text-ink2 [&>svg]:w-4.25 [&>svg]:h-4.25 [&>svg]:text-amb">
            <Icon ve="bulb" s={14} />
            <span>
              {A.uiTx('plOver', { n: tre }) + ' '}
              <a href="#/lo-trinh">{A.uiTx('oddsLateGo')}</a>
            </span>
          </p>
        ) : null}
        <HangViec T={T} />
        <LoViec />
      </div>
      <NhaTienTri />
    </section>
  );
}
