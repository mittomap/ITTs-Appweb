import type { ReactNode } from 'react';
import { A, type DeThi } from '../nen/app';
import { Be, Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { BuocThi, GioLam, ONghe, ThanhDe, cot } from '../nen/lam-bai';
import type { May } from '../nen/may';

/* Mảnh chung của màn thi VSTEP (ThiVstep.tsx) và đề nhiều phần (ThiNhieuPhan.tsx) */
/* Thanh đầu bài. nay: phần đang thi, -1 chưa bắt đầu, bằng số phần là đã nộp */
export function ThanhThi({
  M,
  T,
  tren,
  ten,
  nay,
  cachLam,
  con,
  giua,
}: {
  M: May;
  T: DeThi;
  tren: string;
  ten: string[];
  nay: number;
  cachLam?: string; /* mã hướng dẫn cách làm phần đang mở (A.examHowOf) */
  con?: () => number;
  giua?: ReactNode;
}) {
  const xong = nay >= ten.length,
    dang = nay >= 0 && !xong;
  return (
    <ThanhDe
      ve={A.url.khoThi(A.examOf(T))}
      nhan={xong ? 'Về danh sách đề' : 'Thoát (bài làm được giữ lại)'}
      chan={dang ? 'Bài làm được lưu, nhưng đồng hồ vẫn chạy như phòng thi thật. Hết giờ, phần đang làm sẽ tự nộp.' : undefined}
      chanTen="Bạn đang thi, thoát ra?"
      tren={tren}
      ten={T.title}
      baoLoi={{ where: T.title, key: 'MOCKS', path: [A.MOCKS.indexOf(T)], ask: true }}
    >
      <BuocThi ten={ten} nay={nay} />
      {dang && cachLam && A.hintBtn ? <Html h={A.hintBtn(cachLam)} /> : null}
      {dang && con ? <GioLam M={M} con={con} thap={120} /> : xong ? <span className="tag t-grn">Đã nộp bài</span> : giua}
    </ThanhDe>
  );
}
/* Màn trước khi thi */
export function TruocThi({
  T,
  nhan,
  phu,
  phan,
  luuY,
  batDau,
}: {
  T: DeThi;
  nhan?: string;
  phu: string;
  phan: { k: string; chu: string }[];
  luuY: string[];
  batDau: () => void;
}) {
  return (
    <div className="exam" style={cot(760)}>
      <div className="card pad stack mk-intro">
        <Be mood="happy" s={88} />
        {nhan ? <span className="tag t-grn">{nhan}</span> : null}
        <h2>{T.title}</h2>
        <p className="muted">{phu}</p>
        <div className="mk-rows">
          {phan.map((x, i) => {
            const m = A.skMeta(x.k);
            return (
              <div key={i}>
                <span className="ico" style={{ background: m.tint, color: m.color }}>
                  <Icon ve={m.icon} s={18} />
                </span>
                <b>{`${i + 1}. ${m.name}`}</b>
                <span>{x.chu}</span>
              </div>
            );
          })}
        </div>
        <div className="eyebrow">Lưu ý khi thi</div>
        <ul className="mk-ul">
          {luuY.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        {A.examHow ? (
          <details className="mk-how">
            <summary>{A.uiTx('mkHow')}</summary>
            <Html h={A.examHow(T)} />
          </details>
        ) : null}
        <div className="row clk-acts">
          <a className="btn b-o" href={A.url.khoThi(A.examOf(T))}>
            Hủy
          </a>
          <button className="btn b-r" data-act="start" onClick={batDau}>
            Bắt đầu thi
          </button>
        </div>
      </div>
    </div>
  );
}
/* Ô điểm một kỹ năng ở màn kết quả */
export function ODiem({ k, so, children }: { k: string; so: string; children: ReactNode }) {
  const m = A.skMeta(k);
  return (
    <div className="mk-sc">
      <span className="ico" style={{ background: m.tint, color: m.color }}>
        <Icon ve={m.icon} s={18} />
      </span>
      <small>{m.name}</small>
      <b>{so}</b>
      {children}
    </div>
  );
}
/* Xem lại đoạn nghe sau khi nộp: nghe không giới hạn, có lời thoại */
export function NgheLai({
  g,
  dang,
  ten,
  mo,
  cls,
  phat,
  chuMo,
  children,
}: {
  g: string;
  dang: boolean;
  ten: string;
  mo?: boolean;
  cls?: string;
  phat: (g: string) => void;
  chuMo?: string; /* thay chữ Xem lời thoại */
  children: ReactNode;
}) {
  return (
    <div className="mk-tr-audio">
      <ONghe ma={g} dang={dang} nhan={`${dang ? 'Dừng' : 'Nghe lại'} ${ten}`} ten={ten} bam={() => phat(g)}>
        {dang ? 'Đang phát…' : 'Nghe lại không giới hạn'}
      </ONghe>
      <details className="mk-tr" open={mo}>
        <summary>{`${chuMo || 'Xem lời thoại'} · ${ten}`}</summary>
        <div className={'transcript' + (cls ? ' ' + cls : '')}>{children}</div>
      </details>
    </div>
  );
}
/* Lời giải một câu khi xem lại (A.rl.explain) */
export const LoiGiai = ({ dung, dap, ex, trong }: { dung: boolean; dap: string; ex?: string; trong: boolean }) => (
  <Html h={A.rl.explain(dung, dap, ex, trong)} />
);
/* Dòng dẫn vào Sổ câu sai ở màn kết quả */
export const VaoSoSai = ({ id, chu }: { id: string; chu: string }) =>
  A.wbook && A.wbook.count('m', id) ? (
    <div className="ws-res">
      <Html h={A.wbook.link('m', id)} />
      <span className="muted">{chu}</span>
    </div>
  ) : null;
export type NutTab = { ma: string | number; ten: ReactNode };
export const HangTab = ({ kieu, ds, nay, mo }: { kieu: 'tab' | 'rev'; ds: NutTab[]; nay: string | number; mo: (ma: never) => void }) => (
  <div className="mk-tabs">
    {ds.map((x) => (
      <button key={x.ma} {...{ ['data-' + kieu]: x.ma }} aria-pressed={x.ma === nay} onClick={() => mo(x.ma as never)}>
        {x.ten}
      </button>
    ))}
  </div>
);
