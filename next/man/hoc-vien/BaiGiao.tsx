import { useEffect, type ReactNode } from 'react';
import { A, type DongGiao } from '../nen/app';
import { Be, DauTrang, Icon } from '../nen/chung';
import { Html } from '../nen/html';
import { dangKy, useDuLieu } from '../nen/man';

/* Tài liệu và bài thầy giao của mọi buổi (#/bai-giao): bấm một dòng là tới đúng chỗ nộp. Gom dòng ở src/js/views/hub.js (A.baiGiao), nộp và chấm ở src/js/homework.js (A.hw) */
const NHOM: [string[], string][] = [
  [['again', 'todo'], 'hbHwTodo'],
  [['sent'], 'hbHwSent'],
  [['done'], 'hbHwDone'],
];
function mo(r: DongGiao) {
  const S = r.S,
    t = A.hw!.tasks(S).find((x) => x.id === r.t.id);
  if (t && !A.sessionOpen(r.c.id, S.id)) return void A.hw!.xem(S, t);
  A.hw!.go(S.id);
}
function BaiGiao() {
  useDuLieu();
  const H = A.hw!;
  useEffect(() => {
    const h = setTimeout(() => H.pull(true), 0);
    return () => clearTimeout(h);
  }, []);
  /* Nội dung buổi chưa tải đủ: màn chờ của gói nội dung */
  if (!A.sessionsFull()) {
    const nop = H.cids(),
      own = A.COURSES.find((c) => (c.owned || nop.includes(c.id)) && !A.sessionsFull(c.id)),
      cho = own && A.sessionsWait(own.id);
    if (cho) return <Html h={cho} />;
  }
  const { tasks, docs } = A.baiGiao!(),
    nhieu = new Set([...tasks, ...docs].map((r) => r.c.id)).size > 1;
  if (!tasks.length && !docs.length) {
    const cta = A.heroCta();
    return (
      <>
        <DauTrang dau="" ten={A.uiTx('hbHwT')} />
        <div className="card empty">
          <Be mood="happy" s={72} />
          <p className="muted">{A.uiTx('hbHwNone')}</p>
          <a className="btn b-r" href={cta.href}>
            {cta.btn}
          </a>
        </div>
      </>
    );
  }
  const dong = (r: DongGiao, ve: string, ben: ReactNode) => (
      <button type="button" className="hb-row" key={r.S.id + r.t.id} data-hbhw={r.S.id} data-hbt={r.t.id} onClick={() => mo(r)}>
        <span className="hw-ic" aria-hidden="true">
          <Icon ve={ve} s={18} />
        </span>
        <span className="hb-tx">
          <b>{r.t.name}</b>
          <small>{`${nhieu ? A.courseName(r.c) + ' · ' : ''}Bài ${r.S.no} · ${r.S.title}`}</small>
        </span>
        {ben}
        <Icon ve="next" s={16} />
      </button>
    ),
    khoi = (ten: string, L: ReactNode[]) =>
      L.length ? (
        <section className="stack hb-g gap-2" key={ten}>
          <h3 className="pg-h3">
            {ten} <small className="muted">{L.length}</small>
          </h3>
          <div className="flex flex-col gap-1.5 w-full">{L}</div>
        </section>
      ) : null;
  return (
    <>
      <DauTrang ten={A.uiTx('hbHwT')} phu={A.uiTx('hbHwS')} />
      <div className="card pad stack">
        {NHOM.map(([g, ten]) =>
          khoi(
            A.uiTx(ten),
            tasks
              .filter((r) => g.includes(r.st![0]))
              .sort((a, b) => g.indexOf(a.st![0]) - g.indexOf(b.st![0]))
              .map((r) =>
                dong(r, 'pen', r.x && r.x.gat && r.x.sc != null ? <b className="text-16 text-acI">{`${H.num(r.x.sc)}/${H.num(r.x.max!)}`}</b> : <Html h={H.tag(r.st!)} />),
              ),
          ),
        )}
        {khoi(
          H.tx('docs'),
          docs.map((r) => dong(r, 'book', <Html h={H.tag(r.x ? ['', 'grn', H.tx('docGot')] : ['', 'amb', H.tx('docTodo')])} />)),
        )}
      </div>
    </>
  );
}
dangKy('homework', () => ({ title: A.uiTx('hbHwT'), edit: () => '#/chu-giao-dien', than: <BaiGiao /> }));
